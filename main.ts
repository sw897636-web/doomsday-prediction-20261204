import * as fs from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

// Scored against the 5 verbatim judge criteria:
// 1 date + funny reason in one line, 2 joke lands/surprises, 3 day fits the joke,
// 4 invention, 5 tight single line. Draft round: first seven candidates.
const candidates: Candidate[] = [
  {
    text: "March 14, 2027: the world ends when pi finally repeats and every circle quietly files for divorce.",
    scores: [5, 4, 5, 4, 3],
  },
  {
    text: "February 29, 2028: the world ends because leap day finally demands the four birthdays it is owed.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    text: "December 25, 2026: the world ends when Santa's sleigh is grounded by a software update and nobody gets a patch.",
    scores: [5, 3, 4, 3, 4],
  },
  {
    text: "April 1, 2027: the world ends on April Fools' Day and nobody believes it until Tuesday.",
    scores: [5, 4, 5, 3, 4],
  },
  {
    text: "October 31, 2027: the world ends on Halloween when the ghosts unionize and demand the night off.",
    scores: [5, 4, 4, 4, 4],
  },
  {
    text: "January 1, 2028: the world ends at midnight when every New Year's resolution is filed at once and the server crashes.",
    scores: [5, 3, 4, 3, 3],
  },
  {
    text: "June 21, 2027: the world ends on the longest day of the year because the sun refuses to clock out.",
    scores: [5, 3, 5, 4, 4],
  },
  // Second round: seven more candidates. Winner stays #2 (22/25, highest total).
  {
    text: "February 14, 2027: the world ends on Valentine's Day when the Earth finally reads its card and it says 'it's not you, it's me.'",
    scores: [5, 4, 4, 3, 3],
  },
  {
    text: "November 5, 2027: the world ends on Guy Fawkes Night when the fireworks file a noise complaint against the planet.",
    scores: [5, 4, 4, 4, 4],
  },
  {
    text: "May 4, 2027: the world ends on Star Wars Day when the Force files a restraining order.",
    scores: [5, 3, 5, 3, 4],
  },
  {
    text: "December 31, 2026: the world ends at 11:59 p.m. when the year refuses to turn over and demands a recount.",
    scores: [5, 3, 4, 3, 4],
  },
  {
    text: "September 23, 2027: the world ends on the autumn equinox when day and night finally split the planet 50/50 in the divorce.",
    scores: [5, 3, 4, 4, 3],
  },
  {
    text: "July 4, 2027: the world ends on Independence Day when the fireworks union votes to strike at noon.",
    scores: [5, 3, 4, 3, 4],
  },
  {
    text: "August 12, 2027: the world ends during the Perseid meteor shower when one star too many shows up and the sky files an overcrowding fine.",
    scores: [5, 3, 3, 4, 3],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

// Highest total wins; ties break to the shorter line.
const ranked = [...candidates].sort(
  (a, b) => total(b) - total(a) || a.text.length - b.text.length,
);
const winner = ranked[0];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, winner.text, "utf8");
