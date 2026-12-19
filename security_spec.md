# Security Specification & Red-Team Payloads — GROWFLUENCE

## 1. Data Invariants
1. **Portfolio & Blog Authorship Integrity**: Only verified Growfluence administrators (`request.auth.token.email_verified == true` and either bootstrapped studio admin email or registered in `/admins/{uid}`) can create, edit, or delete `/portfolioProjects/{projectId}` and `/blogPosts/{postId}`.
2. **Enquiry PII Isolation**: Contact enquiries contain user PII (`name`, `email`, `company`, `message`). Public visitors may submit new enquiries (`create`) with `status == "new"` and `createdAt == request.time`, but `get`, `list`, `update`, and `delete` are strictly denied to non-admins.
3. **Immutable Audit & Ownership Fields**: `createdAt` and `createdBy` cannot be altered on updates; `updatedAt` must equal `request.time`.
4. **Strict Payload Boundaries**: Every document enforces exact key allowlists (`hasAll` + `hasOnly`), bounded string sizes, regex-validated slugs/emails/IDs, and bounded arrays (`deliverables <= 10`, `tags <= 8`).
