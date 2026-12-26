# Handling unknown payout responses

*Remittance ledger, independent private project, September 2026. Go, PostgreSQL.*

## Problem

A payout to a mobile-money wallet is sent to a provider, and the provider answers later.
Sometimes the system does not recognize the answer. The first version of the code
treated anything unrecognized as a permanent decline.

## Context

The system is built to send money across borders, over bank and mobile-money rails. It
has not launched, and I am its only engineer. A payout is the last step and it can’t be
undone: once the provider has paid a wallet, the money is gone.

## Decision

Model an unrecognized response as its own state, `unsure`, instead of folding it
into `declined`. An unsure payout is never resent until its real state is known.

## Trade-offs

Mapping unknowns to “declined” is simple and keeps the state machine small, but it
invites a retry or a reroute to another rail. If the first send actually
succeeded, the recipient is paid twice. Mapping unknowns to “succeeded” is worse:
the sender is charged and nobody is paid. A third state costs more code, and someone
has to look at any payout that stays unsure, but it avoids both mistakes.

## Implementation

- Unrecognized provider responses become `unsure`, not a permanent decline.
- Before any resend, the system polls the provider for the payout’s status. A payout
  that might still be live is never rerouted to another rail.
- The payout provider interface gained a way to confirm state before a retry, so
  every rail has to answer “did this already happen?” before sending again.
- Workers lease payout rows to claim them, and each payout settles in its own
  transaction, so one stuck payout cannot hold up the rest of the queue.

## Result

An unclear answer now has its own state, which someone can look into, instead of a
silent decline that could trigger a duplicate payment.

## What I learned

When a side effect is irreversible, “I don’t know” has to be a real state. Confirm
before acting again, and never let an unknown resolve itself to whichever answer
is easiest to code.
