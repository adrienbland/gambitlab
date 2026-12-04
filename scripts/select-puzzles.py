#!/usr/bin/env python3
"""Picks the puzzles GambitLab ships from the Lichess puzzle database (CC0).

Usage: python3 scripts/select-puzzles.py <lichess_db_puzzle.csv.zst> <out.tsv.gz>
Keeps well-known puzzles (popular, played a lot, settled rating), spread over the whole
rating range, at most PER_BIN per 100-point bin, the most popular first.
"""
import csv, gzip, io, subprocess, sys
from collections import defaultdict

SRC, OUT = sys.argv[1], sys.argv[2]
PER_BIN = 2800
MIN_POP, MIN_PLAYS, MAX_RD = 85, 1000, 80

bins = defaultdict(list)
proc = subprocess.Popen(["zstd", "-dc", SRC], stdout=subprocess.PIPE)
reader = csv.DictReader(io.TextIOWrapper(proc.stdout, encoding="utf-8"))
seen = 0
for row in reader:
    seen += 1
    try:
        rating, rd, pop, plays = int(row["Rating"]), int(row["RatingDeviation"]), int(row["Popularity"]), int(row["NbPlays"])
    except ValueError:
        continue
    if not (400 <= rating < 2900):
        continue
    # Very easy and very hard puzzles have a less settled rating: looser rules there, for beginners and experts
    edge = rating < 900 or rating >= 2500
    if pop < (70 if edge else MIN_POP) or plays < (200 if edge else MIN_PLAYS) or rd > (120 if edge else MAX_RD):
        continue
    bins[rating // 100].append((pop, plays, row))
proc.wait()

kept = []
for b in sorted(bins):
    best = sorted(bins[b], key=lambda t: (-t[0], -t[1]))[:PER_BIN]
    kept.extend(r for _, _, r in best)

with gzip.open(OUT, "wt", encoding="utf-8", compresslevel=9) as f:
    f.write("id\tfen\tmoves\trating\tpopularity\tplays\tthemes\topening\n")
    for r in kept:
        opening = (r.get("OpeningTags") or "").split(" ")[0]
        f.write("\t".join([r["PuzzleId"], r["FEN"], r["Moves"], r["Rating"], r["Popularity"], r["NbPlays"], r["Themes"], opening]) + "\n")
print(f"{seen} lus, {len(kept)} gardés, {len(bins)} tranches", file=sys.stderr)
