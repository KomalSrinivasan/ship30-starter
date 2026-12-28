# Day 13 starter. Legacy code: refactor the structure, keep every behaviour.
import csv
import json
import re
import sys


def main():
    if len(sys.argv) != 2:
        print(json.dumps({"error": "usage: grades.py <csv>"}))
        sys.exit(1)
    path = sys.argv[1]
    try:
        f = open(path, newline="", encoding="utf-8")
        rows = list(csv.reader(f))
        f.close()
    except (OSError, UnicodeDecodeError):
        print(json.dumps({"error": "unreadable_file"}))
        sys.exit(1)
    names = []
    display = {}
    totals = {}
    counts = {}
    warnings = []
    rownum = 0
    for row in rows:
        rownum = rownum + 1
        if rownum == 1:
            continue
        if len(row) == 0:
            continue
        name = row[0].strip()
        if name == "":
            continue
        key = name.lower()
        if key not in display:
            display[key] = name
            names.append(key)
            totals[key] = 0
            counts[key] = 0
        # maths
        if len(row) > 1:
            cell = row[1].strip()
        else:
            cell = ""
        if cell == "":
            warnings.append("row " + str(rownum) + ": blank mark counted as 0")
            mark = 0
        elif re.fullmatch(r"[0-9]+", cell):
            mark = int(cell)
        else:
            warnings.append("row " + str(rownum) + ": bad mark counted as 0")
            mark = 0
        totals[key] = totals[key] + mark
        counts[key] = counts[key] + 1
        # science
        if len(row) > 2:
            cell = row[2].strip()
        else:
            cell = ""
        if cell == "":
            warnings.append("row " + str(rownum) + ": blank mark counted as 0")
            mark = 0
        elif re.fullmatch(r"[0-9]+", cell):
            mark = int(cell)
        else:
            warnings.append("row " + str(rownum) + ": bad mark counted as 0")
            mark = 0
        totals[key] = totals[key] + mark
        counts[key] = counts[key] + 1
        # english
        if len(row) > 3:
            cell = row[3].strip()
        else:
            cell = ""
        if cell == "":
            warnings.append("row " + str(rownum) + ": blank mark counted as 0")
            mark = 0
        elif re.fullmatch(r"[0-9]+", cell):
            mark = int(cell)
        else:
            warnings.append("row " + str(rownum) + ": bad mark counted as 0")
            mark = 0
        totals[key] = totals[key] + mark
        counts[key] = counts[key] + 1
    students = []
    top = None
    best = None
    sum_avg = 0
    for key in names:
        avg = round(totals[key] / counts[key], 1)
        sum_avg = sum_avg + avg
        if counts[key] > 3:
            # merged student (more than one row)
            if avg > 90:
                grade = "A"
            elif avg >= 70:
                grade = "B"
            elif avg >= 50:
                grade = "C"
            else:
                grade = "F"
        else:
            if avg > 90:
                grade = "A"
            elif avg >= 70:
                grade = "B"
            elif avg >= 50:
                grade = "C"
            else:
                grade = "F"
        students.append({"name": display[key], "average": avg, "grade": grade})
        if best is None or avg > best:
            best = avg
            top = display[key]
    if len(names) > 0:
        class_average = round(sum_avg / len(names), 1)
    else:
        class_average = None
    report = {
        "students": students,
        "class_average": class_average,
        "top": top,
        "warnings": warnings,
    }
    print(json.dumps(report))
    sys.exit(0)


main()
