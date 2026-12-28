// Day 13 starter. Legacy code: refactor the structure, keep every behaviour.
const fs = require("fs");

function main() {
  if (process.argv.length !== 3) {
    console.log(JSON.stringify({ error: "usage: grades.js <csv>" }));
    process.exit(1);
  }
  const path = process.argv[2];
  let text;
  try {
    text = fs.readFileSync(path, "utf8");
  } catch (e) {
    console.log(JSON.stringify({ error: "unreadable_file" }));
    process.exit(1);
  }
  const lines = text.split(/\r?\n/);
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  const names = [];
  const display = {};
  const totals = {};
  const counts = {};
  const warnings = [];
  let rownum = 0;
  for (const line of lines) {
    rownum = rownum + 1;
    if (rownum === 1) continue;
    if (line === "") continue;
    const row = line.split(",");
    const name = row[0].trim();
    if (name === "") continue;
    const key = name.toLowerCase();
    if (!(key in display)) {
      display[key] = name;
      names.push(key);
      totals[key] = 0;
      counts[key] = 0;
    }
    let cell, mark;
    // maths
    if (row.length > 1) cell = row[1].trim();
    else cell = "";
    if (cell === "") {
      warnings.push("row " + rownum + ": blank mark counted as 0");
      mark = 0;
    } else if (/^[0-9]+$/.test(cell)) {
      mark = parseInt(cell, 10);
    } else {
      warnings.push("row " + rownum + ": bad mark counted as 0");
      mark = 0;
    }
    totals[key] = totals[key] + mark;
    counts[key] = counts[key] + 1;
    // science
    if (row.length > 2) cell = row[2].trim();
    else cell = "";
    if (cell === "") {
      warnings.push("row " + rownum + ": blank mark counted as 0");
      mark = 0;
    } else if (/^[0-9]+$/.test(cell)) {
      mark = parseInt(cell, 10);
    } else {
      warnings.push("row " + rownum + ": bad mark counted as 0");
      mark = 0;
    }
    totals[key] = totals[key] + mark;
    counts[key] = counts[key] + 1;
    // english
    if (row.length > 3) cell = row[3].trim();
    else cell = "";
    if (cell === "") {
      warnings.push("row " + rownum + ": blank mark counted as 0");
      mark = 0;
    } else if (/^[0-9]+$/.test(cell)) {
      mark = parseInt(cell, 10);
    } else {
      warnings.push("row " + rownum + ": bad mark counted as 0");
      mark = 0;
    }
    totals[key] = totals[key] + mark;
    counts[key] = counts[key] + 1;
  }
  const students = [];
  let top = null;
  let best = null;
  let sumAvg = 0;
  for (const key of names) {
    // round half to even at 1 decimal, same as Python round(x, 1)
    const raw = totals[key] / counts[key];
    let avg;
    if (Number.isInteger(raw * 4) && !Number.isInteger(raw * 2)) {
      const lo = Math.floor(raw * 10);
      avg = lo % 2 === 0 ? lo / 10 : (lo + 1) / 10;
    } else {
      avg = Number(raw.toFixed(1));
    }
    sumAvg = sumAvg + avg;
    let grade;
    if (counts[key] > 3) {
      // merged student (more than one row)
      if (avg > 90) grade = "A";
      else if (avg >= 70) grade = "B";
      else if (avg >= 50) grade = "C";
      else grade = "F";
    } else {
      if (avg > 90) grade = "A";
      else if (avg >= 70) grade = "B";
      else if (avg >= 50) grade = "C";
      else grade = "F";
    }
    students.push({ name: display[key], average: avg, grade: grade });
    if (best === null || avg > best) {
      best = avg;
      top = display[key];
    }
  }
  let classAverage = null;
  if (names.length > 0) {
    const raw = sumAvg / names.length;
    if (Number.isInteger(raw * 4) && !Number.isInteger(raw * 2)) {
      const lo = Math.floor(raw * 10);
      classAverage = lo % 2 === 0 ? lo / 10 : (lo + 1) / 10;
    } else {
      classAverage = Number(raw.toFixed(1));
    }
  }
  const report = {
    students: students,
    class_average: classAverage,
    top: top,
    warnings: warnings,
  };
  console.log(JSON.stringify(report));
  process.exit(0);
}

main();
