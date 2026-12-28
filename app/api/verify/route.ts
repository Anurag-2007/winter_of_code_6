
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const OWNER = process.env.GITHUB_OWNER!;
const REPO = process.env.GITHUB_REPO!;
const TOKEN = process.env.GITHUB_TOKEN!;

const GITHUB_API = `https://api.github.com/repos/${OWNER}/${REPO}/contents`;

function normalizeEmail(value: string): string {
  return value.toLowerCase().replace(/\s+/g, "").trim();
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

async function fetchCSV(filename: string): Promise<string> {
  const response = await fetch(`${GITHUB_API}/${filename}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Unable to fetch ${filename}: ${response.status}`);
  }

  const data = await response.json();

  if (!data.content) {
    throw new Error(`No CSV content found in ${filename}`);
  }

  return Buffer.from(data.content, "base64").toString("utf-8");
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
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const [devfolioCSV, gformCSV] = await Promise.all([
      fetchCSV("devfolio.csv"),
      fetchCSV("gform.csv"),
    ]);

    const devfolioRows = parseCSV(devfolioCSV);
    const gformRows = parseCSV(gformCSV);

    const devHeaders = devfolioRows[0].map((h) => h.trim());
    const formHeaders = gformRows[0].map((h) => h.trim());

    const devEmailIndex = devHeaders.indexOf("Email");
    const firstNameIndex = devHeaders.indexOf("First Name");
    const lastNameIndex = devHeaders.indexOf("Last Name");

    const formEmail1Index = formHeaders.indexOf("Email address");
    const formEmail2Index = formHeaders.indexOf("Email");

    if (
      devEmailIndex === -1 ||
      firstNameIndex === -1 ||
      lastNameIndex === -1 ||
      formEmail1Index === -1 ||
      formEmail2Index === -1
    ) {
      throw new Error("CSV column headers do not match the expected format.");
    }

    // Find the participant in Devfolio.
    const participant = devfolioRows.slice(1).find(
      (row) => normalizeEmail(row[devEmailIndex] || "") === email
    );

    if (!participant) {
      return NextResponse.json({
        success: false,
        message: "This email was not found in Winter of Code 6.0 registrations.",
      });
    }

    // Check whether either Google Form email matches the Devfolio email.
    const verified = gformRows.slice(1).some((row) => {
      const email1 = normalizeEmail(row[formEmail1Index] || "");
      const email2 = normalizeEmail(row[formEmail2Index] || "");

      return email1 === email || email2 === email;
    });

    if (!verified) {
      return NextResponse.json({
        success: false,
        message: "We couldn't find a matching verification form submission for this email.",
      });
    }

    const firstName = (participant[firstNameIndex] || "").trim();
    const lastName = (participant[lastNameIndex] || "").trim();
    const fullName = `${firstName} ${lastName}`.trim();

    if (!fullName) {
      throw new Error("Participant name is missing.");
    }

    return NextResponse.json(
      {
        success: true,
        participant: {
          name: fullName,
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
        message: "Verification is temporarily unavailable. Please try again later.",
      },
      { status: 500 }
    );
  }
}
