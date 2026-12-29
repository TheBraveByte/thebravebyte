# A spec before the code: resumable uploads in Rixl’s Go SDK

*Rixl, video platform, November 2026. Go, tus, OpenSpec.*

## Problem

A coding agent can write a retry loop in a minute. It can’t know which failures are worth
a retry unless somebody says so. When nobody does, the code still picks an answer.

## Context

Rixl’s Go SDK sent a file in one request. If the connection dropped near the end of a large
video, all of it had to be sent again. Before a change like this I write a short spec, in a
format called OpenSpec, and it is saved in the repository beside the code. A coding agent
can draft from it. I decide what goes in, read the diff and run the tests.

## Decision

Write down what must happen in each case, before how. The spec has 3 requirements and 7
cases, each as “when this happens, then that”. A dropped connection, a wrong position, a
refusal and a canceled upload each have their own answer.

## Trade-offs

The new upload is a separate method, and the old one stays as it was. Replacing it would
have been less to explain, but the upload service makes its own record of each file, so
every upload would have had two. A spec also takes time to write and has to be kept true.
A small fix doesn’t get one.

## Implementation

- After a dropped connection the client waits, asks the server how much it has, and
  carries on from there.
- If client and server disagree about the position, it asks again at once.
- A refusal, such as 403, fails at once. Trying again wouldn’t help.
- The address of an unfinished upload is remembered, so sending the same file later
  continues it.
- The tests run against a stand-in server that drops connections, moves the position and
  answers with errors.

## Result

About 550 lines of client and 480 lines of tests, merged in December 2026. The pull request
also lists 3 questions that the spec didn’t settle. The server side isn’t live yet, so this
has been tested with the stand-in and not with real uploads.

[Read the spec](https://github.com/rixlhq/rixl-go/tree/main/openspec/changes/resumable-tus-uploads)
or [the pull request](https://github.com/rixlhq/rixl-go/pull/37).

## What I learned

A spec is a review that happens before there is any code. The cases I had to think about
became the list of tests, and the diff was easier to judge against them.
