# A small bot that takes money

*Telegram subscription bot, personal project, November 2025. Go, PostgreSQL.*
Longer write-up: [How a “simple” Telegram bot turned into a payment system](https://ayaacodes.hashnode.dev/simple-telegram-bot).

## Problem

A friend asked for a “simple” Telegram bot that sells subscriptions. I built it in
three days, and it ended up with code for three payment providers. Their webhooks
could arrive twice, late, or not at all, and one of them returned inconsistent JSON.

## Context

Users pick a plan, pay, and get activated. Any bug in that path either gives away
paid access or takes money without delivering anything. I built it alone.

## Decision

Treat it as a payment system from the start: one payment manager in front of every
provider, with each provider verifying its own webhooks.

## Trade-offs

A single hard-coded provider would have been quicker. A manager in front of all
three takes more code up front, but each provider checks payments its own way while
the subscription logic stays in one place.

## Implementation

- I wrote code for Stripe, Paystack and NOWPayments, behind one payment manager.
  The last version uses one of them.
- Webhooks are checked with a keyed hash compared in constant time. A “paid” event
  that arrives twice sets the same status again.
- Database calls retry with exponential backoff and jitter, behind a circuit
  breaker.
- A flexible string type parses the fields where one provider returned
  inconsistent types, because I could not fix their API.
- Exchange rates are cached for a short time, so a slow rate provider does not
  fail a checkout.

## Result

A forged webhook is rejected before it can activate anything, and a repeated one
changes nothing.

## What I learned

Size the engineering by what happens when it fails, not by how small the project
looks. This bot only writes its payment events to a log. Next time each one goes into
the database from the first version, so a disputed payment can be checked later.
