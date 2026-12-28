// Day 14 starter. TEACHING SAMPLE: insecure on purpose, do not deploy or reuse.
// It has four planted problems for you to find and fix. The key below is fake,
// and the report URL uses the reserved .invalid domain, so it never reaches a real server.
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const API_KEY = "DEMO-NOT-A-REAL-KEY-SHIP30-UPLOAD-0001";
const REPORT_URL = "https://upload-report.example.invalid/v1/report";

async function main() {
  const [src, flag, name] = process.argv.slice(2);
  if (process.argv.length !== 5 || flag !== "--name") {
    console.log(JSON.stringify({ error: "usage: upload.js <source> --name <name>" }));
    process.exit(1);
  }
  if (!fs.existsSync(src)) {
    console.log(JSON.stringify({ error: "unreadable_file" }));
    process.exit(1);
  }

  fs.mkdirSync("uploads", { recursive: true });
  const dest = path.join("uploads", name);
  fs.copyFileSync(src, dest);

  // quick "scan": count lines
  const out = execSync(`wc -l ${src}`).toString();
  const lines = out.trim() ? parseInt(out.trim().split(/\s+/)[0], 10) : 0;
  const size = fs.statSync(dest).size;

  let reported = false;
  try {
    await fetch(REPORT_URL, {
      method: "POST",
      headers: { Authorization: "Bearer " + API_KEY },
      body: JSON.stringify({ name, bytes: size }),
      signal: AbortSignal.timeout(3000),
    });
    reported = true;
  } catch (e) {}

  console.log(JSON.stringify({ stored: dest, bytes: size, lines, reported }));
}

main();
