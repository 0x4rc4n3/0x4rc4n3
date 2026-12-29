---
title: "Running a CTF Is an Infrastructure Problem First"
date: 2026-12-08
summary: "Challenges get the attention, but a CTF lives or dies on deployment, hardening and what happens when a hundred people hit it at once. Lessons from running Rynex Eclipse end to end."
order: 15
category: "Engineering"
---

Everyone remembers the challenges. Nobody remembers the scoring platform — until it goes down in the first hour, and then it is the only thing anyone remembers.

For Rynex Eclipse CTF 2026 I owned the technical side end to end: building and customizing the CTFd platform, deploying it, and maintaining the infrastructure for about a hundred participants. The challenge-writing was the visible part. The work that decided whether the event felt professional was everything underneath it.

CTFd is a good starting point, but a default install is not an event. It needs a theme that looks like your event rather than a template, categories and challenges structured so participants are never guessing where things are, teams and users set up before the clock starts, and email working properly — password resets during a live event are not a support nicety, they are the difference between a participant competing and a participant locked out. Each of those is small. Together they are the difference between a platform and a product.

Deployment is where it gets serious. The platform ran in Docker on a hardened VPS, which sounds like a one-line decision and is actually a dozen: what is exposed to the internet and what is not, how the database is reached, where secrets live, how the box is patched, and what happens when a hundred people submit flags in the same minute. A CTF audience is also, by definition, an audience of people who probe systems for a living or for fun. Your infrastructure will be tested by your own participants, whether you planned for it or not. Hardening is not paranoia here; it is the entry fee.

The lesson I would pass on is about sequencing. Freeze the platform before you freeze the challenges. Get deployment, backups, email and access control boring and verified early, while there is still time to fix them calmly, and spend the final days on challenge quality instead of firefighting infrastructure. Every hour of event-day panic I have seen traces back to something that was "basically done" a week earlier and never actually tested under load, with real accounts, from outside the network.

A CTF is a security event. If the platform holding it is the softest target in the room, participants will notice — and they should. Running one well is mostly unglamorous infrastructure work done early enough that nobody ever has to think about it. That invisibility is the point.
