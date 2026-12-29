---
id: RQ
status: draft
origin: code
sourceOfTruth: code
---

# Requirements catalogue

## Functional

| ID | Requirement | Priority | Origin | Confirmed by | Use cases |
| --- | --- | --- | --- | --- | --- |
| RF-001 | Claim and record consumed events | Must | code | released code | consumeWithInbox |
| RF-002 | Store, claim and complete events to publish | Must | code | released code | publishWithOutbox |
| RF-003 | Accept a model and a serializer of the application | Must | code | released code | useOwnModel |
| RF-004 | Give default models with their indexes | Must | code | released code | createIndexes |

## Non-functional

| ID | Quality attribute | Requirement | Measure | Priority |
| --- | --- | --- | --- | --- |
| RNF-001 | Reliability | Only the owner of the token changes a claimed document (RN-003, RN-004) | Unit tests of the store | Must |
| RNF-002 | Portability | Node.js 20.19+, Mongoose 8 / 9 | CI runs both Mongoose majors | Must |
