import type {EventMessage} from '@resilientmq/core';
import {DefaultEventSerializer, StandardEventSerializer, getSerializer} from '../src/index.js';

describe('StandardEventSerializer', () => {
    it('round-trips every supported event field', () => {
        const serializer = new StandardEventSerializer();
        const event: EventMessage = {
            messageId: 'event-1',
            type: 'order.created',
            payload: {orderId: 42},
            status: 'PENDING_PUBLICATION',
            routingKey: 'orders.created',
            properties: {headers: {traceId: 'trace-1'}}
        };

        expect(serializer.fromStorageFormat(serializer.toStorageFormat(event))).toEqual(event);
        expect(serializer.getIdentityFilter(event)).toEqual({messageId: 'event-1'});
        expect(serializer.getStatusField()).toBe('status');
    });

    it('accepts hydrated documents and omits null optional fields', () => {
        const serializer = new StandardEventSerializer();
        expect(serializer.fromStorageFormat({
            toObject: () => ({_id: 'legacy-id', payload: null})
        })).toEqual({messageId: 'legacy-id', payload: null});
    });

    it('stores the payload that publishing the event would send', () => {
        const serializer = new StandardEventSerializer();
        const at = new Date(0);
        const buffer = Buffer.from('hi');
        const stored = serializer.toStorageFormat({
            messageId: 'json-form',
            payload: {at, buffer, bytes: new Uint8Array([1, 2]), money: {cents: 5, toJSON: () => '0.05'}, list: [null]}
        });

        expect(stored.payload).toEqual({at, buffer, bytes: {0: 1, 1: 2}, money: '0.05', list: [null]});
    });

    it('returns stored binary data as a Buffer', () => {
        const serializer = new StandardEventSerializer();
        const binary = {_bsontype: 'Binary', sub_type: 0, buffer: Buffer.from('hi!!'), position: 2};
        const event = serializer.fromStorageFormat({
            messageId: 'binary',
            payload: {list: [binary]},
            properties: {headers: {signature: binary}}
        });

        expect(event.payload).toEqual({list: [Buffer.from('hi')]});
        expect(event.properties).toEqual({headers: {signature: Buffer.from('hi')}});
    });

    it('retains the shared compatibility serializer', () => {
        expect(DefaultEventSerializer).toBeInstanceOf(StandardEventSerializer);
        expect(getSerializer()).toBe(DefaultEventSerializer);
    });
});
