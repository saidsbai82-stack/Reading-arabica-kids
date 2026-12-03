# Firestore Security Rules Specification

## Data Invariants
1. Only `learnwithbrotes@gmail.com` (verified) or documents in `/admins/{uid}` have administrative privileges.
2. Regular signed-in users can read/list ONLY their own `/accessGrants/{uid}` document and their own verified `/preapprovedEmails` match.
3. Regular users can NEVER list `/inviteCodes`, `/admins`, or other users' `/accessGrants`.
4. A user cannot self-approve `/accessGrants/{uid}` (`status: 'approved'`) without atomically redeeming an `'active'` `/inviteCodes/{codeId}` or `'active'` `/preapprovedEmails/{preapprovalId}` in the same transaction (`getAfter` / `get`).
5. All `createdAt` / `updatedAt` timestamps must equal `request.time`, and immutable fields (`uid`, `createdAt`, `code`, `createdByUid`, `email` on preapprovals) cannot be modified on update.

## Adversarial Payloads ("Dirty Dozen") Expected to Return PERMISSION_DENIED
1. Unauthenticated read/write to `/accessGrants/u1` or `/inviteCodes/CODE1234`.
2. User `u1` creating `/accessGrants/u1` with `status: 'approved', grantedBy: 'admin'` directly.
3. User `u1` creating `/accessGrants/u1` with `status: 'approved', grantedBy: 'code', inviteCode: 'FAKECODE'` without atomically updating `/inviteCodes/FAKECODE`.
4. User `u1` updating `/accessGrants/u1` from `'pending'` to `'approved'` with a forged `updatedAt` timestamp or ghost field `isAdmin: true`.
5. User `u1` updating `/accessGrants/u2` (cross-user access).
6. User `u1` querying/listing `/accessGrants` without filtering to `uid == request.auth.uid`.
7. User `u1` listing `/inviteCodes` to scrape unused codes.
8. User `u1` creating `/inviteCodes/MYCODE1` (non-admin code minting).
9. User `u1` incrementing `/inviteCodes/CODE1234` `usedCount` without atomically activating `/accessGrants/u1` in the same transaction.
10. User `u1` redeeming `/inviteCodes/CODE1234` when `status == 'used'` or `status == 'revoked'` or `usedCount >= maxUses`.
11. Unverified email (`email_verified: false`) pretending to be `learnwithbrotes@gmail.com` to access admin routes.
12. User `u1` poisoning `/accessGrants/{longId}` with an oversized `id` (>128 chars) or oversized `note` (>200 chars).
