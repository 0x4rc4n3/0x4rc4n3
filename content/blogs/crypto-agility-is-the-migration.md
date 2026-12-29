---
title: "Crypto-Agility Is the Migration. The Algorithm Is Just the First Swap."
date: 2026-12-16
summary: "Post-quantum migration is not a one-time algorithm replacement. It is building systems that can swap cryptography again — because this will not be the last transition."
order: 16
category: "Post-Quantum"
---

Ask a team about their post-quantum migration and you will usually hear an algorithm name. ML-KEM for key exchange, ML-DSA for signatures, maybe a hybrid construction during the transition. Those are reasonable answers to the wrong question.

The right question is: how hard is it for us to change our cryptography at all?

That property has a name — crypto-agility — and it is the actual deliverable of a PQC migration. The move from RSA and ECDSA to lattice-based schemes is the first forced swap most systems have ever faced. It will not be the last. Parameter sets get revised, implementations get broken, standards evolve, and the next transition will arrive on somebody else's timeline, the same way this one did. A system that hardcodes its algorithms today, and merely hardcodes different ones tomorrow, has migrated its constants, not its architecture.

In practice, agility is unglamorous engineering. Algorithm identifiers travel with the data they protect, so a verifier knows what it is looking at instead of assuming. Keys carry metadata — type, purpose, creation, expiry — rather than being anonymous byte strings whose meaning lives in a developer's memory. Negotiation exists where two parties meet, so a hybrid handshake can fall forward to pure post-quantum later without a flag day. And there is an inventory: you cannot swap what you cannot find, which is why a cryptography bill of materials comes before any of this.

Hybrid constructions deserve their reputation as the pragmatic middle step — classical and post-quantum together, secure if either holds — but they are also where agility gets tested. A hybrid you cannot turn off is just two dependencies instead of one. The design goal is a system where dropping the classical half is a configuration change with a test suite behind it, not a rewrite.

None of this requires predicting the future. It requires admitting the present choice is temporary. Teams that treat PQC migration as an algorithm purchase will do this work again in a decade, under pressure, from scratch. Teams that treat it as an agility project will do it once, and every transition after that is routine.

Swap the algorithm, by all means. But build the system that can swap it again.
