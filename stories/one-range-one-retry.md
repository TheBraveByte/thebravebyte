# One range, one retry: splitting Rixl’s video encoding across workers

*Rixl, video platform, December 2026. Go, PostgreSQL, gRPC, FFmpeg.*

## Problem

One worker encoded each version of a video from start to finish. If it died near the
end, that work was lost and the whole encode ran again. A long video also held one
worker for a long time.

## Context

Each upload is encoded into several resolutions and packaged for streaming. The
platform already kept its state in Postgres, and the video workers reached it through
the core API. A teammate and I built the earlier pipeline together. I designed and
wrote the change described here.

## Decision

Cut each video into short time ranges and make every range its own piece of work.
Any worker can take any range, and a separate step joins them when all are ready.

## Trade-offs

A message broker would hand out work the moment it appears, but it is another system
to run. Workers ask for work on a short timer instead, so a range can wait a few
seconds before it starts. In return, all the state sits in one database, where it can
be queried and repaired. Splitting also adds a join step that can fail on its own.

## Implementation

- Ranges are cut on the same boundaries the streaming format uses, so the joined
  video has the same segments as one encoded in a single pass.
- A worker claims a range with `FOR UPDATE SKIP LOCKED`, so two workers never take
  the same one.
- A failed range retries after a growing delay. After a fixed number of tries, the
  video is marked as failed, with the reason.
- If a worker goes quiet, a sweep returns its range to the queue.
- A late or repeated failure report never spends a second retry.

## Result

A crash now costs one range instead of the whole encode, and every video goes through
the same path. I haven’t published speed figures, because I don’t have production
numbers I can show.

## What I learned

Make the unit of work as small as the amount you can afford to lose. Retries,
recovery and sharing work between machines all get simpler from there.
