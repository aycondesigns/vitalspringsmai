# VitalSprings Firestore Security Specification

## 1. Data Invariants
1. Every document in `/doctors/{doctorId}`, `/patients/{patientId}`, and `/userRoles/{uid}` is strictly owned by `request.auth.uid`.
2. Standard writes require `request.auth != null && request.auth.token.email_verified == true`.
3. `ownerId` / `uid`, `role`, and `createdAt` are immutable after creation; `createdAt == request.time` on create and `updatedAt == request.time` on update.
4. No user can read another user's PII (email, phone, license, address, medical summary).
5. `/doctors/{doctorId}/accessLogs/{logId}` requires parent `/doctors/{doctorId}` to exist and belong to `request.auth.uid` (Master Gate), and audit logs are strictly append-only (no client update or delete).
6. All document IDs match `^[a-zA-Z0-9_\-]+$` and are `<= 128` characters.
7. All arrays (`allergies`, `medicalConditions`, `currentMedications`) are bounded to `<= 20` items with first-element type checks when non-empty.

## 2. "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Identity Spoofing (Doctor create)**: `{ "ownerId": "other-uid", ... }` -> Denied (`ownerId == request.auth.uid`).
2. **Unverified Write**: Verified email false on doctor profile create -> Denied (`email_verified == true`).
3. **Shadow Field Injection**: Doctor profile update with `{ "isVerifiedLicense": true }` -> Denied (`hasOnly` + blueprint).
4. **Role Escalation**: Changing `/userRoles/{uid}` `role` from `"patient"` to `"doctor"` -> Denied (update disallowed).
5. **Cross-Tenant PII Read**: Authenticated user A calling `get(/doctors/userB)` -> Denied (`doctorId == request.auth.uid`).
6. **Cross-Tenant List Scraping**: Calling `list(/patients)` without owner filter -> Denied (`resource.data.ownerId == request.auth.uid`).
7. **Timestamp Forgery**: Setting `createdAt: "2020-01-01T00:00:00Z"` -> Denied (`createdAt == request.time`).
8. **ID Poisoning**: Creating `/doctors/bad$id!...` -> Denied (`isValidId`).
9. **Value Poisoning**: Setting `fullName: 12345` or 500-char string on update -> Denied (`isValidDoctorProfile`).
10. **Array Bomb**: Setting `allergies` with 50 items -> Denied (`size() <= 20`).
11. **Orphaned Audit Log**: Creating `/doctors/uid/accessLogs/log1` when `/doctors/uid` does not exist -> Denied (Master Gate `exists`).
12. **Audit Log Tampering**: Updating or deleting an existing `/doctors/uid/accessLogs/log1` -> Denied (`allow update, delete: if false`).
