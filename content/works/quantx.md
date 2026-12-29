---
title: "QuantX"
type: IMPLEMENTED · NOT AUDITED
order: 3
image: /uploads/quantx-card.svg
stack: Python, pyca cryptography, ML-KEM, ML-DSA, REST sidecar
duration: Implemented, test-passing
cardDesc: Hybrid auth engine; 252 tests, strict mypy, CI.
impact: Crypto-agile hybrid authentication engine; 252 tests passing with strict mypy and gating CI.
link: https://github.com/0x4rc4n3/QuantX
imageAlt: QuantX project card
summary: A crypto-agile, hybrid classical + post-quantum authentication engine in Python — backends are composed from a validated configuration, not coded per deployment.
---
## The idea
QuantX is a crypto-agile, hybrid (classical + post-quantum) authentication engine, shipped as independently publishable Python packages plus an optional REST sidecar. A backend is chosen from a menu of parts in one `quantx.yaml`, checked by one fail-closed validator, and composed from small components behind typed contracts.

## Key pieces
- Post-quantum primitives from pyca `cryptography` — **ML-KEM** and **ML-DSA**; no hand-rolled primitives and no substitute library where a primitive is blocked.
- Production private keys stay in an HSM or KMS; resident keys are used through signer/decapsulator interfaces and never returned.
- Algorithm selection is explicit and replaceable at the API boundary, so swapping algorithms is a configuration choice, not a rewrite.

## Honest status
Implemented and test-passing (252 tests, strict mypy, gating CI), but **not production-ready, audited, or independently reviewed**. Open items include golden vectors, conformance suites and independent review.

[View the source repository](https://github.com/0x4rc4n3/QuantX).
