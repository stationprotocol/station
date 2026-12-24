# monitor

Cadence: every four hours.

Fetch every source in `sources.json`. Write one `session-HHMM.md` from `templates/SESSION.md` listing what is new since the last session, one line per item with source and link. Skip a source that fails and record the failure under Failures.
