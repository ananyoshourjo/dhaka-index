import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";

import { findReplacedJobs, type ListedJob } from "../src/lib/job-duplicates";

const bdjobs = (id: number) => `https://bdjobs.com/h/details/${id}`;
const old: ListedJob = {
  id: 1,
  title: "AI Engineer",
  company: "Prime Bank",
  url: "https://bdrecruit.net/job/ai-engineer-prime-bank",
  applyUrl: bdjobs(1569737),
  deadlineAt: "2027-01-10",
  inFeed: false,
};
const listed: ListedJob = {
  ...old,
  id: 2,
  company: "Prime Bank PLC.",
  url: `${bdjobs(1569737)}?ln=1`,
  applyUrl: null,
  inFeed: true,
};
const match = [{ id: 1, replacementId: 2 }];

test("a copy the feed moved to another URL is replaced, even if its title changed", () => {
  assert.deepEqual(findReplacedJobs([old, listed]), match);
  assert.deepEqual(
    findReplacedJobs([old, { ...listed, title: "Engineer, AI", company: "PBL" }]),
    match,
  );
  assert.deepEqual(
    findReplacedJobs([{ ...old, applyUrl: "https://example.com/portal" }, listed]),
    match,
  );
});

test("different vacancies and ambiguous matches stay listed", () => {
  const noId = { ...old, applyUrl: null };
  for (const jobs of [
    [{ ...old, inFeed: true }, listed],
    [old, { ...listed, inFeed: false }],
    [old, { ...listed, url: bdjobs(1569738) }],
    [old, { ...listed, deadlineAt: "2027-01-11" }],
    [{ ...old, deadlineAt: null }, { ...listed, deadlineAt: null }],
    [noId, { ...listed, company: "City Bank" }],
    [noId, { ...listed, title: "AI Engineer (Contractual)" }],
    [noId, listed, { ...listed, id: 3, url: bdjobs(1569738) }],
  ]) {
    assert.deepEqual(findReplacedJobs(jobs), []);
  }
});

test("replacing a job moves only active bookmarks and hides the old copy", () => {
  // cloud-db.ts is server-only, so run its actual statements rather than copies.
  const source = fs.readFileSync(path.join(process.cwd(), "src", "lib", "cloud-db.ts"), "utf8");
  const sql = (name: string) => {
    const found = source.match(new RegExp(`const ${name} = \`([\\s\\S]*?)\``))?.[1];
    assert.ok(found, name);
    return found;
  };
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(`CREATE TABLE jobs (id INTEGER PRIMARY KEY, title TEXT, company TEXT, canonical_url TEXT,
      apply_url TEXT, deadline_at TEXT, admin_title TEXT, admin_company TEXT, admin_deadline_at TEXT,
      admin_deadline_override INTEGER DEFAULT 0, last_seen_at TEXT, expired_at TEXT, expiry_reason TEXT,
      deleted_at TEXT, source_key TEXT DEFAULT 'dhaka-index-feed');
    CREATE TABLE job_user_state (user_id TEXT, job_id INTEGER, bookmarked_at TEXT, archived_at TEXT,
      PRIMARY KEY (user_id, job_id));
    INSERT INTO jobs (id, title) VALUES (1, 'old'), (2, 'new');
    INSERT INTO job_user_state VALUES
      ('bookmarked', 1, 'early', NULL), ('both', 1, 'early', NULL), ('both', 2, 'late', NULL),
      ('archived', 1, 'early', 'then'), ('archived-only', 1, NULL, 'then');`);
    db.prepare(sql("MOVE_BOOKMARKS_SQL")).run(2, 1);
    db.prepare(sql("EXPIRE_REPLACED_JOB_SQL")).run("now", 1);
    assert.deepEqual(
      db.prepare("SELECT user_id, bookmarked_at, archived_at FROM job_user_state WHERE job_id = 2 ORDER BY user_id").all().map((row) => ({ ...row })),
      [
        { user_id: "bookmarked", bookmarked_at: "early", archived_at: null },
        { user_id: "both", bookmarked_at: "late", archived_at: null },
      ],
    );
    assert.deepEqual(db.prepare(sql("LISTED_FEED_JOBS_SQL")).all().map((row) => row.id), [2]);
  } finally {
    db.close();
  }
});
