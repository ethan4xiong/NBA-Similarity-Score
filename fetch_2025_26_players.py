from __future__ import annotations

import json
from pathlib import Path

import pandas as pd


URL = "https://www.basketball-reference.com/leagues/NBA_2026_per_game.html"
OUT = Path("data/nba-2025-26-players.json")


def pct(value: object) -> float:
    if pd.isna(value) or value == "":
        return 0.0
    return round(float(value) * 100, 1)


def num(value: object, default: float = 0.0) -> float:
    if pd.isna(value) or value == "":
        return default
    return float(value)


def estimate_advanced(row: pd.Series) -> dict[str, float]:
    pts = num(row["PTS"])
    reb = num(row["TRB"])
    ast = num(row["AST"])
    stl = num(row["STL"])
    blk = num(row["BLK"])
    fga = num(row["FGA"])
    fta = num(row["FTA"])
    tov = num(row["TOV"])
    fg_pct = pct(row["FG%"])
    efg = pct(row["eFG%"])
    ts = 0.0

    if fga + 0.44 * fta > 0:
        ts = round(pts / (2 * (fga + 0.44 * fta)) * 100, 1)

    usage = min(40, max(10, 18 + pts * 0.42 + ast * 0.35 + tov * 0.55))
    per = min(36, max(5, 8 + pts * 0.42 + reb * 0.35 + ast * 0.32 + stl * 1.1 + blk * 1.1 - tov * 0.55))
    bpm = min(14, max(-8, -4 + pts * 0.13 + reb * 0.18 + ast * 0.34 + stl * 0.9 + blk * 0.75 - tov * 0.35))
    obpm = min(10, max(-6, -3 + pts * 0.14 + ast * 0.38 + (ts - 56) * 0.08 - tov * 0.22))
    dbpm = min(6, max(-4, -1.8 + reb * 0.12 + stl * 0.8 + blk * 0.95))
    vorp = min(10, max(0, (bpm + 4) * num(row["G"]) * num(row["MP"]) / 8200))
    ws48 = min(0.34, max(0.02, 0.08 + (ts - 54) * 0.006 + pts * 0.0018 + reb * 0.0015 + ast * 0.0012))
    tov_pct = min(24, max(3, 100 * tov / (fga + 0.44 * fta + tov))) if fga + fta + tov > 0 else 0

    return {
        "FGP": fg_pct,
        "TPP": pct(row["3P%"]),
        "FTP": pct(row["FT%"]),
        "TSP": ts,
        "EFG": efg,
        "PER": round(per, 1),
        "BPM": round(bpm, 1),
        "OBPM": round(obpm, 1),
        "DBPM": round(dbpm, 1),
        "VORP": round(vorp, 1),
        "WS48": round(ws48, 3),
        "USG": round(usage, 1),
        "TOVP": round(tov_pct, 1),
    }


def main() -> None:
    tables = pd.read_html(URL)
    df = tables[0]
    df = df[df["Rk"] != "Rk"].copy()
    df["G"] = pd.to_numeric(df["G"], errors="coerce")
    df["MP"] = pd.to_numeric(df["MP"], errors="coerce")

    df["_is_tot"] = df["Team"].eq("TOT")
    df = (
        df.sort_values(["Player", "_is_tot", "G", "MP"], ascending=[True, False, False, False])
        .drop_duplicates("Player", keep="first")
        .copy()
    )

    # Keep the comparison pool useful by removing tiny-sample players.
    df = df[(df["G"] >= 10) & (df["MP"] >= 10)]
    df = df.sort_values("PTS", ascending=False)

    players = []
    for _, row in df.iterrows():
        player = {
            "Player": str(row["Player"]),
            "Team": str(row["Team"]),
            "Pos": str(row["Pos"]),
            "Age": int(num(row["Age"])),
            "G": int(num(row["G"])),
            "MP": round(num(row["MP"]), 1),
            "PTS": round(num(row["PTS"]), 1),
            "TRB": round(num(row["TRB"]), 1),
            "AST": round(num(row["AST"]), 1),
            "STL": round(num(row["STL"]), 1),
            "BLK": round(num(row["BLK"]), 1),
            "TOV": round(num(row["TOV"]), 1),
            "FGA": round(num(row["FGA"]), 1),
            "TPA": round(num(row["3PA"]), 1),
            "FTA": round(num(row["FTA"]), 1),
        }
        player.update(estimate_advanced(row))
        players.append(player)

    payload = {
        "source": URL,
        "season": "2025-26",
        "seasonType": "Regular Season",
        "filters": {"minGames": 10, "minMinutesPerGame": 10},
        "players": players,
    }

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Wrote {len(players)} players to {OUT}")


if __name__ == "__main__":
    main()
