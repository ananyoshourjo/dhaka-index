export type ListedJob = {
  id: number;
  title: string;
  company: string;
  url: string;
  applyUrl: string | null;
  deadlineAt: string | null;
  /** Whether the newest feed import still contained this job. */
  inFeed: boolean;
};

const VACANCY_URLS: [string, RegExp][] = [
  ["bdjobs", /^https:\/\/bdjobs\.com\/(?:h|jobs)\/details\/(\d+)\/?(?:[?#]|$)/i],
  ["brac", /^https:\/\/careers\.brac\.net\/jobs\/[a-z0-9-]+-(\d+)\/?(?:[?#]|$)/i],
  ["robi", /^https:\/\/(?:www\.)?robicareer\.com\/job-portal\/jobs\/job-detail\/(\d+)\/?(?:[?#]|$)/i],
];

/** Identifies one vacancy, from its own page or from the page it applies through. */
function vacancyId(job: ListedJob) {
  for (const url of [job.url, job.applyUrl ?? ""]) {
    for (const [site, pattern] of VACANCY_URLS) {
      const id = pattern.exec(url)?.[1];
      if (id) return `${site}:${id}`;
    }
  }
  return null;
}

function words(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^\p{L}\p{M}\p{N}+#]+/gu, " ")
    .trim();
}

function employerNames(company: string) {
  const bracketed = [...company.matchAll(/\(([^)]*)\)/g)].map((match) => match[1]);
  return [company.replace(/\([^)]*\)/g, " "), ...bracketed]
    .map((name) =>
      words(name)
        .replace(/\b(?:limited|ltd|plc|pvt|private|bangladesh)\b/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);
}

function sameEmployer(first: string, second: string) {
  const names = employerNames(second);
  return employerNames(first).some((name) => names.includes(name));
}

/**
 * Finds jobs that left the feed because it now lists the same vacancy under
 * another URL. Jobs still in the feed are never returned for removal.
 */
export function findReplacedJobs(jobs: ListedJob[]) {
  const current = jobs
    .filter((job) => job.inFeed && job.deadlineAt)
    .map((job) => ({ job, vacancy: vacancyId(job) }));
  const replaced: { id: number; replacementId: number }[] = [];

  for (const old of jobs) {
    if (old.inFeed || !old.deadlineAt) continue;
    const vacancy = vacancyId(old);
    const sameDeadline = current.filter(({ job }) => job.deadlineAt === old.deadlineAt);
    let match = sameDeadline.find((item) => vacancy && item.vacancy === vacancy);

    if (!match) {
      // Without a shared ID, accept only one advert with the same title and
      // employer. Two different IDs always mean two different vacancies.
      const similar = sameDeadline.filter(
        (item) =>
          !(vacancy && item.vacancy) &&
          words(item.job.title) === words(old.title) &&
          sameEmployer(item.job.company, old.company),
      );
      if (similar.length === 1) match = similar[0];
    }

    if (match) replaced.push({ id: old.id, replacementId: match.job.id });
  }

  return replaced;
}
