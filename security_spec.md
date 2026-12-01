# FutureMe Firestore Security Specification

## 1. Data Invariants
1. Every `/users/{userId}` workspace document is strictly owned by `request.auth.uid == userId` with `request.auth.token.email_verified == true`.
2. Every `/users/{userId}/notes/{noteId}` document requires an existing parent `/users/{userId}` document owned by `request.auth.uid`, and `ownerUid` must equal `request.auth.uid`.
3. `createdAt` and `ownerUid` are immutable after document creation; `createdAt` and `updatedAt` must match `request.time`.
4. All arrays (`exploredZones`, `talkedAvatars`) are bounded to `size() <= 10`, and all string fields have strict `.size()` upper bounds.
5. No blanket `isSignedIn()` reads or client-delegated `list` queries exist; `allow list` validates `resource.data.ownerUid == request.auth.uid` without `get()`/`exists()` loops.

## 2. Adversarial Payloads Blocked by Rules
1. Unauthenticated read/write to `/users/uid1`.
2. Verified user A reading or writing `/users/uidB`.
3. Unverified email (`email_verified: false`) writing to `/users/uid1`.
4. Shadow update adding `"isAdmin": true` or `"role": "superadmin"` to `/users/uid1`.
5. Oversized `displayName` (> 80 chars) or `body` (> 2000 chars).
6. Forged `ownerUid` matching another user on `create`.
7. Mutating `ownerUid` or `createdAt` during `update`.
8. Backdating `createdAt` or `updatedAt` instead of using server `request.time`.
9. Oversized `exploredZones` array (> 10 items) or invalid non-string first element.
10. Invalid document ID containing path-injection or disallowed characters (> 128 chars or non `[a-zA-Z0-9_-]`).
11. Creating an orphaned `/users/{userId}/notes/{noteId}` without a valid parent workspace.
12. Unscoped `list` query attempting to scrape other users' workspaces or notes.
