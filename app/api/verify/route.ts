import { NextRequest, NextResponse } from "next/server";
import { unstable_cache } from "next/cache";

export const dynamic = "force-dynamic";

const OWNER = process.env.GITHUB_OWNER!;
const REPO = process.env.GITHUB_REPO!;
const TOKEN = process.env.GITHUB_TOKEN!;

const GITHUB_API = `https://api.github.com/repos/${OWNER}/${REPO}/contents`;

const CACHE_24_HOURS = 86400;
const CACHE_5_MINUTES = 300;

function normalizeEmail(value: string): string {
  return value.toLowerCase().replace(/\s+/g, "").trim();
}

function cleanHeader(value: string): string {
  return value
    .replace(/^\uFEFF/, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

// CSV parser supporting quoted fields, commas and multiline cells.
function parseCSV(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < csv.length; i++) {
    const char = csv[i];

    if (char === '"') {
      if (quoted && csv[i + 1] === '"') {
        cell += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && csv[i + 1] === "\n") i++;

      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }

  return rows;
}

// Fetch CSV files from the private GitHub repository.
// The raw media type works up to 100 MB. Next.js can't cache items over 2 MB,
// so the files are kept in server memory for 5 minutes instead.
const csvCache = new Map<string, { text: string; expires: number }>();

async function fetchCSV(filename: string): Promise<string> {
  const cached = csvCache.get(filename);
  if (cached && cached.expires > Date.now()) return cached.text;

  const response = await fetch(`${GITHUB_API}/${filename}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: "application/vnd.github.raw+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Unable to fetch ${filename}: ${response.status}`);
  }

  const text = await response.text();
  csvCache.set(filename, {
    text,
    expires: Date.now() + CACHE_5_MINUTES * 1000,
  });
  return text;
}

// Extract username from a GitHub URL or a plain username.
function extractGitHubUsername(value: string): string | null {
  const input = value.trim();

  if (!input) return null;

  let username = input;

  if (input.toLowerCase().includes("github.com")) {
    try {
      const url = new URL(
        input.startsWith("http") ? input : `https://${input}`
      );

      if (url.hostname.toLowerCase() !== "github.com") {
        return null;
      }

      username = url.pathname.split("/").filter(Boolean)[0] || "";
    } catch {
      return null;
    }
  }

  username = username.replace(/^@/, "");

  return /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(username)
    ? username
    : null;
}

class GitHubRateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GitHubRateLimitError";
  }
}

// Fetch GitHub API data with server-side caching.
async function fetchGitHubJSON(url: string): Promise<any> {
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    next: { revalidate: CACHE_24_HOURS },
  });

  const remaining = response.headers.get("x-ratelimit-remaining");

  if (
    response.status === 429 ||
    (response.status === 403 && remaining === "0")
  ) {
    const reset = response.headers.get("x-ratelimit-reset");

    throw new GitHubRateLimitError(
      `GitHub rate limit reached. Reset timestamp: ${reset || "unknown"}`
    );
  }

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  return response.json();
}

// Calculate programming language percentages across the top 10 repositories.
async function calculateGitHubLanguages(username: string) {
  const repos = await fetchGitHubJSON(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=1`
  );

  if (!Array.isArray(repos)) {
    throw new Error("Unexpected GitHub repository response.");
  }

  // Ignore forks and archived repositories.
  // GitHub returns repositories sorted by most recently pushed.
  const selectedRepos = repos
    .filter((repo: any) => !repo.fork && !repo.archived)
    .slice(0, 10);

  if (selectedRepos.length === 0) {
    return [];
  }

  // Fetch language statistics in batches of 5.
  const languageResults: Record<string, number>[] = [];

  for (let i = 0; i < selectedRepos.length; i += 5) {
    const batch = selectedRepos.slice(i, i + 5);

    const batchResults = await Promise.all(
      batch.map(async (repo: any) => {
        try {
          return await fetchGitHubJSON(repo.languages_url);
        } catch (error) {
          if (error instanceof GitHubRateLimitError) {
            throw error;
          }

          console.warn(
            `Could not fetch languages for repository: ${repo.full_name}`
          );

          return {};
        }
      })
    );

    languageResults.push(...batchResults);
  }

  // Aggregate bytes across all selected repositories.
  const totals: Record<string, number> = {};

  for (const languages of languageResults) {
    for (const [language, bytes] of Object.entries(languages)) {
      totals[language] = (totals[language] || 0) + Number(bytes);
    }
  }

  const totalBytes = Object.values(totals).reduce(
    (sum, bytes) => sum + bytes,
    0
  );

  if (!totalBytes) return [];

  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name, bytes]) => ({
      name,
      percentage: Number(((bytes / totalBytes) * 100).toFixed(1)),
    }));
}

// Cache the complete language result by GitHub username for 24 hours.
// This avoids rebuilding the result from 10 repository requests on repeat visits.
const getCachedGitHubLanguages = unstable_cache(
  async (username: string) => calculateGitHubLanguages(username),
  ["woc6-github-languages-v1"],
  {
    revalidate: CACHE_24_HOURS,
  }
);

async function getGitHubLanguages(username: string) {
  try {
    return await getCachedGitHubLanguages(username);
  } catch (error) {
    if (error instanceof GitHubRateLimitError) {
      console.warn("GitHub rate limit reached:", error.message);
    } else {
      console.error("GitHub language extraction error:", error);
    }

    return [];
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!TOKEN || !OWNER || !REPO) {
      throw new Error("GitHub environment variables are missing.");
    }

    const body = await request.json();
    const email = normalizeEmail(body.email || "");

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Fetch both CSV files. Cached for 5 minutes.
    const [devfolioCSV, gformCSV] = await Promise.all([
      fetchCSV("devfolio.csv"),
      fetchCSV("gform.csv"),
    ]);

    const devfolioRows = parseCSV(devfolioCSV);
    const gformRows = parseCSV(gformCSV);

    if (!devfolioRows.length || !gformRows.length) {
      throw new Error("CSV files are empty.");
    }

    const devHeaders = devfolioRows[0].map(cleanHeader);
    const formHeaders = gformRows[0].map(cleanHeader);

    const devEmailIndex = devHeaders.indexOf("email");
    const firstNameIndex = devHeaders.indexOf("first name");
    const lastNameIndex = devHeaders.indexOf("last name");
    const genderIndex = devHeaders.indexOf("gender");
    const githubIndex = devHeaders.indexOf("github account");

    const formEmail1Index = formHeaders.indexOf("email address");

    const formEmail2Index = formHeaders.findIndex((h) =>
      h.startsWith("email use the same email address")
    );

    if (
      devEmailIndex === -1 ||
      firstNameIndex === -1 ||
      lastNameIndex === -1 ||
      genderIndex === -1 ||
      githubIndex === -1 ||
      formEmail1Index === -1 ||
      formEmail2Index === -1
    ) {
      throw new Error("CSV column headers do not match the expected format.");
    }

    // Find participant in Devfolio.
    const participant = devfolioRows.slice(1).find(
      (row) => normalizeEmail(row[devEmailIndex] || "") === email
    );

    if (!participant) {
      return NextResponse.json({
        success: false,
        rsvp: true,
        message: "This email was not found in Winter of Code 6.0 registrations.",
      });
    }

    // Either Google Form email column can verify the participant.
    const verified = gformRows.slice(1).some((row) => {
      const email1 = normalizeEmail(row[formEmail1Index] || "");
      const email2 = normalizeEmail(row[formEmail2Index] || "");

      return email1 === email || email2 === email;
    });

    if (!verified) {
      return NextResponse.json({
        success: false,
        rsvp: true,
        message: "We couldn't find a matching verification form submission for this email.",
      });
    }

    const firstName = (participant[firstNameIndex] || "").trim();
    const lastName = (participant[lastNameIndex] || "").trim();
    // Gender only picks the mascot; the value itself is never sent to the page.
    const gender = (participant[genderIndex] || "").trim().toLowerCase();
    const mascot = ["female", "woman", "f"].includes(gender)
      ? "female"
      : ["male", "man", "m"].includes(gender)
        ? "male"
        : "neutral";

    const fullName = `${firstName} ${lastName}`.trim();

    if (!fullName) {
      throw new Error("Participant name is missing.");
    }

    // Extract GitHub languages.
    const githubUsername = extractGitHubUsername(
      participant[githubIndex] || ""
    );

    const languages = githubUsername
      ? await getGitHubLanguages(githubUsername)
      : [];

    return NextResponse.json(
      {
        success: true,
        participant: {
          name: fullName,
          mascot,
          githubUsername,
          languages,
        },
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("WOC6 verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Verification is temporarily unavailable. Please try again later.",
      },
      { status: 500 }
    );
  }
}