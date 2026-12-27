import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";

// cloud-db.ts is server-only, so run its actual statement rather than a copy.
function expirySql() {
  const source = fs.readFileSync(path.join(process.cwd(), "src", "lib", "cloud-db.ts"), "utf8");
  const sql = source.match(/function expireFeedJobsStatement[\s\S]*?`([\s\S]*?)`/)?.[1];
  assert.ok(sql);
  return sql;
}

function expiredIds(importedAt: string | null) {
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(`CREATE TABLE jobs (
      id INTEGER PRIMARY KEY, source_key TEXT DEFAULT 'dhaka-index-feed', deadline_at TEXT,
      admin_deadline_override INTEGER DEFAULT 0, admin_deadline_at TEXT,
      last_seen_at TEXT, expired_at TEXT, expiry_reason TEXT, deleted_at TEXT
    );
    INSERT INTO jobs (id, deadline_at, last_seen_at) VALUES
      (1, '2026-12-26', 'import'), (2, '2026-12-27', 'import'), (3, NULL, 'import'),
      (4, NULL, 'earlier'), (5, '2027-01-05', 'earlier'), (6, '2026-12-26', 'import'),
      (7, '2027-01-05', 'import');
    INSERT INTO jobs (id, source_key, deadline_at, last_seen_at) VALUES (8, 'manual', '2026-12-01', 'earlier');
    UPDATE jobs SET admin_deadline_override = 1, admin_deadline_at = '2027-01-01' WHERE id = 6;
    UPDATE jobs SET admin_deadline_override = 1, admin_deadline_at = '2026-12-01' WHERE id = 7;`);
    db.prepare(expirySql()).run("now", importedAt, "2026-12-27");
    return db.prepare("SELECT id FROM jobs WHERE expired_at IS NOT NULL ORDER BY id").all().map((row) => row.id);
  } finally {
    db.close();
  }
}

test("a feed import expires passed deadlines even for jobs still in the feed", () => {
  assert.deepEqual(expiredIds("import"), [1, 4, 7]);
});

test("with an unchanged feed only passed deadlines expire", () => {
  assert.deepEqual(expiredIds(null), [1, 7]);
});
