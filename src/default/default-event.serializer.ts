import type {EventMessage} from '@resilientmq/core';
import type {EventSerializer, StoredEventDocument} from '../types/index.js';

interface DocumentWithToObject {
    toObject(): StoredEventDocument;
}

/** Default serializer for the connector-owned event model. */
export class StandardEventSerializer implements EventSerializer {
    /**
     * Serializes every ResilientMQ event field used by the supported core contract. The payload
     * is stored so that it publishes the same JSON as the event it came from.
     */
    toStorageFormat(event: EventMessage): StoredEventDocument {
        return {
            messageId: event.messageId,
            type: event.type ?? null,
            payload: toStoredPayload(event.payload),
            status: event.status ?? null,
            routingKey: event.routingKey ?? null,
            properties: event.properties ?? null
        };
    }

    /**
     * Reconstructs an event from a plain or hydrated Mongoose document, with stored binary data
     * returned as `Buffer`.
     */
    fromStorageFormat(document: StoredEventDocument): EventMessage {
        const source = isDocumentWithToObject(document) ? document.toObject() : document;
        const event: EventMessage = {
            messageId: String(source.messageId ?? source._id),
            payload: restoreBuffers(source.payload)
        };
        if (typeof source.type === 'string') event.type = source.type;
        if (typeof source.status === 'string') event.status = source.status;
        if (typeof source.routingKey === 'string') event.routingKey = source.routingKey;
        if (source.properties && typeof source.properties === 'object') {
            event.properties = restoreBuffers(source.properties) as NonNullable<EventMessage['properties']>;
        }
        return event;
    }

    /** Uses the standard status field. */
    getStatusField(): string {
        return 'status';
    }

    /** Uses the stable RabbitMQ message identifier. */
    getIdentityFilter(event: EventMessage): Record<string, unknown> {
        return {messageId: event.messageId};
    }
}

/** Shared default serializer instance retained for compatibility. */
export const DefaultEventSerializer = new StandardEventSerializer();

/**
 * Applies the conversions of `JSON.stringify()` that BSON does not: `toJSON()` methods and typed
 * arrays. Dates, buffers and BSON values keep their type, which reads back with the same JSON.
 */
function toStoredPayload(value: unknown, key = ''): unknown {
    if (keepsItsType(value)) return value;
    const {toJSON} = value as {toJSON?: (key: string) => unknown};
    const source = typeof toJSON === 'function' ? toJSON.call(value, key) : value;
    if (keepsItsType(source)) return source;
    if (Array.isArray(source)) return source.map((item, index) => toStoredPayload(item, String(index)));
    if (source instanceof Map || source instanceof Set || source instanceof RegExp) return source;
    return Object.fromEntries(
        Object.entries(source as object).map(([name, item]) => [name, toStoredPayload(item, name)])
    );
}

function keepsItsType(value: unknown): boolean {
    return value === null
        || typeof value !== 'object'
        || value instanceof Date
        || Buffer.isBuffer(value)
        || '_bsontype' in value;
}

/** MongoDB returns a stored `Buffer` as a BSON `Binary`, which serializes to a base64 string. */
function restoreBuffers(value: unknown): unknown {
    if (value === null || typeof value !== 'object') return value;
    if (Array.isArray(value)) return value.map(restoreBuffers);
    const binary = value as {_bsontype?: string; sub_type?: number; buffer: Uint8Array; position: number};
    if (binary._bsontype === 'Binary' && binary.sub_type === 0) {
        return Buffer.from(binary.buffer.subarray(0, binary.position));
    }
    if (Object.getPrototypeOf(value) !== Object.prototype) return value;
    return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, restoreBuffers(item)]));
}

function isDocumentWithToObject(value: StoredEventDocument): value is StoredEventDocument & DocumentWithToObject {
    return typeof value.toObject === 'function';
}
