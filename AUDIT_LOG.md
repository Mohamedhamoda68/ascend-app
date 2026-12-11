1:28 deep ph_c1l1 built (mkvid_deep.py, regdeep.py, vid_deep.js) pushed; needs live check (~3 min). next: ph_c1l2 from book pp14+


17:28 exam/bank data defects found while building the per-subject game banks (build 39bd7c1):

1. exam/bank/en-2023-first.json — 26 questions carry a numeric `answer` (values 1, 2, 3 only; never 4) while the options are keyed A/B/C/D. It is not a missing key, it is a different encoding, and it cannot be resolved without the source paper: 1-based means A/B/C, 0-based means B/C/D. Left as-is and excluded from the game. IDs (suffix): 001, 002, 003, 004, 005, 007, 008, 009, 011, 013, 014, 015, 017, 018, 019, 020, 022, 023, 024, 026, 027, 029, 030, 031, 033, 034.
2. exam/bank/en/*.json (14 papers) — whole-paper copies of the same 14 files that sit at exam/bank/en-*.json. 15 files, 627,768 bytes. No JavaScript in the app references exam/bank/en/, so removing it would not break a reference; kept anyway because no existing content is deleted.
3. exam/bank/bi-6-6-past.json — 18 questions titled «التراكيب الجيولوجية» with subject "bio" and a geology source URL. Geology content under a biology filename; deliberately left out of the biology index and out of the biology game bank.
4. exam/bank/index.json lists 42 of the 43 per-lesson biology banks; bi-6-6-past.json is the one missing (see 3).
