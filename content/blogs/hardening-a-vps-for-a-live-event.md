---
title: "Hardening a Public VPS When the Audience Attacks for Fun"
date: 2026-12-24
summary: "A live-event server faces two threats at once: the internet's background noise and your own participants. What actually matters when you put a box in public."
order: 17
category: "Security"
---

Put any server on the public internet and it starts being probed within minutes — credential stuffing against SSH, scanners walking every port, bots looking for yesterday's CVE. That is the background noise every VPS lives with. Now run a security event on that server, and add a second audience: a hundred participants whose entire hobby is finding the way in.

That was the situation for the Rynex Eclipse CTF infrastructure, which I deployed and maintained on a hardened VPS. It clarified something checklists tend to blur: hardening is not a list of settings, it is a short list of decisions about exposure, and everything else is detail.

The first decision is what the internet can reach at all. A live event needs its public face — the platform, over HTTPS — and almost nothing else. Every additional open port is a promise you have to keep forever: patch it, monitor it, justify it. Databases and admin interfaces belong behind the application or behind authenticated access, never beside it. Most real-world server compromises I have read about were not exotic; something that did not need to be public was public, with a password that did not need to be weak.

The second decision is how you get in. Key-based SSH, no password login, no direct root, and a firewall that defaults to denying everything you did not explicitly choose. None of this is clever. All of it is the difference between a scanner's noise staying noise and becoming an incident during your event.

The third is what happens when something still goes wrong — because planning only for success is how a bad hour becomes a lost event. Backups that have actually been restored once, logs you can read after the fact, and a deployment you can rebuild from configuration rather than from memory. Docker helped here: the platform was a defined stack, not a snowflake server tuned by hand over weeks.

What I would not spend time on: obscure ports, banner games, and other theatre that makes a server feel hidden without making it safer. Attackers scan everything anyway; your participants certainly will.

Hardening a public box is mostly subtraction. Expose less, authenticate properly, and be able to rebuild. The rest is maintenance — which, during a live event, is exactly what you want it to be: boring.
