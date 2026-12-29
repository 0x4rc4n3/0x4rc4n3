---
title: "Apex-PQ"
type: PROTOTYPE
order: 4
image: /uploads/apex-pq-login.png
stack: ML-DSA-44, liboqs, Chrome MV3, SQLite, Docker
duration: University prototype
cardDesc: PQC login backed by a 3-replica ledger, 2-of-3 quorum.
impact: End-to-end post-quantum login backed by a 3-replica ledger with a 2-of-3 write quorum.
link: https://github.com/0x4rc4n3/Apex-PQ
imageAlt: Apex-PQ login screen showing wallet-based post-quantum sign-in
summary: Passwordless university identity prototype: ML-DSA-44 challenge-response login, an admin-approved registry, an encrypted browser wallet and a replicated hash-chain ledger.
---
## What it does
Apex-PQ models a university identity portal where students use a browser wallet and post-quantum signatures to authenticate.
## Key pieces
- Challenge-response login using **ML-DSA-44** via liboqs and `did:key` identifiers.
- Chrome Manifest V3 wallet extension.
- Three-replica, hash-chained SQLite ledger with a 2-of-3 write quorum.
- Dockerized deployment for repeatable evaluation.

This is an educational prototype, not production software.
[View the source repository](https://github.com/0x4rc4n3/Apex-PQ).
