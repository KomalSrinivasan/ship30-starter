# Day 14 starter. TEACHING SAMPLE: insecure on purpose, do not deploy or reuse.
# It has four planted problems for you to find and fix. The key below is fake,
# and the report URL uses the reserved .invalid domain, so it never reaches a real server.
import json
import os
import shutil
import subprocess
import sys
import urllib.request

API_KEY = "DEMO-NOT-A-REAL-KEY-SHIP30-UPLOAD-0001"
REPORT_URL = "https://upload-report.example.invalid/v1/report"


def main():
    if len(sys.argv) != 4 or sys.argv[2] != "--name":
        print(json.dumps({"error": "usage: upload.py <source> --name <name>"}))
        sys.exit(1)
    src, name = sys.argv[1], sys.argv[3]
    if not os.path.exists(src):
        print(json.dumps({"error": "unreadable_file"}))
        sys.exit(1)

    os.makedirs("uploads", exist_ok=True)
    dest = os.path.join("uploads", name)
    shutil.copyfile(src, dest)

    # quick "scan": count lines
    out = subprocess.run(f"wc -l {src}", shell=True, capture_output=True, text=True)
    lines = int(out.stdout.split()[0]) if out.stdout.strip() else 0
    size = os.path.getsize(dest)

    reported = False
    try:
        body = json.dumps({"name": name, "bytes": size}).encode()
        req = urllib.request.Request(REPORT_URL, data=body, headers={"Authorization": "Bearer " + API_KEY})
        urllib.request.urlopen(req, timeout=3)
        reported = True
    except Exception:
        pass

    print(json.dumps({"stored": dest, "bytes": size, "lines": lines, "reported": reported}))


main()
