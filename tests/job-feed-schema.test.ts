import assert from "node:assert/strict";
import test from "node:test";

import { validateJobFeed } from "../src/lib/job-feed-schema";

test("accepts and normalizes the public four-field feed", () => {
  const feed = validateJobFeed({
    schemaVersion: 1,
    generatedAt: "2026-07-26T12:00:00.000Z",
    license: "CC0-1.0",
    jobs: [
      {
        title: " Product Designer ",
        company: " Example Ltd ",
        deadline: "2026-08-15",
        url: "https://example.com/jobs/1#apply",
      },
    ],
  });

  assert.deepEqual(feed.jobs, [
    {
      title: "Product Designer",
      company: "Example Ltd",
      deadline: "2026-08-15",
      url: "https://example.com/jobs/1",
    },
  ]);
});

test("preserves only IDLC vacancy routes and still rejects duplicate jobs", () => {
  const base = "https://apps.idlc.com/career";
  const first = base + "#/jobsDetails/2215";
  const second = base + "#/jobsDetails/2216";
  const parse = (...urls: string[]) =>
    validateJobFeed({
      schemaVersion: 1,
      generatedAt: "2026-12-14T00:00:00.000Z",
      license: "CC0-1.0",
      jobs: urls.map((url) => ({ title: "Analyst", company: "IDLC", deadline: null, url })),
    }).jobs.map((job) => job.url);

  assert.deepEqual(parse(first, second), [first, second]);
  assert.throws(() => parse(first, first), /repeats/);
  for (const other of ["https://example.com/career", base + "/other", base + "?q=1"]) {
    assert.deepEqual(parse(other + "#/jobsDetails/2215"), [other]);
  }
  for (const suffix of ["0", "012", "abc", "2215/extra", "2215?x=1"]) {
    assert.deepEqual(parse(base + "#/jobsDetails/" + suffix), [base]);
  }
});

test("rejects unsafe URLs and duplicate canonical links", () => {
  assert.throws(() =>
    validateJobFeed({
      schemaVersion: 1,
      generatedAt: "2026-07-26T12:00:00.000Z",
      license: "CC0-1.0",
      jobs: [
        {
          title: "Role",
          company: "Company",
          deadline: null,
          url: "http://example.com/jobs/1",
        },
      ],
    }),
  );

  assert.throws(() =>
    validateJobFeed({
      schemaVersion: 1,
      generatedAt: "2026-07-26T12:00:00.000Z",
      license: "CC0-1.0",
      jobs: [
        {
          title: "Role one",
          company: "Company",
          deadline: null,
          url: "https://example.com/jobs/1",
        },
        {
          title: "Role two",
          company: "Company",
          deadline: null,
          url: "https://example.com/jobs/1#apply",
        },
      ],
    }),
  );
});
