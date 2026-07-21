/**
 * Stage 4 — resolve the merge conflict between branch `borbala` and branch `daniel`.
 * Every hunk resolves to "both": neither side is the one to drop.
 */

export const BRANCHES = { ours: 'borbala', theirs: 'daniel' };

export const CHOICES = ['ours', 'theirs', 'both'];

export const HUNKS = [
  {
    id: 'morning',
    ours: 'const morning = () => coffee(2) + "good morning";',
    theirs: 'const morning = () => snooze(9) + "five more minutes";',
    both: 'const morning = () => snooze(9) + coffee(2) + "good morning";',
  },
  {
    id: 'weekend',
    ours: 'const weekend = () => walk(pomeranian) + sunlight;',
    theirs: 'const weekend = () => build(sideProject) + Codex;',
    both: 'const weekend = () => walk(pomeranian) + build(sideProject) + us;',
  },
  {
    id: 'forever',
    ours: 'export default borbala;',
    theirs: 'export default daniel;',
    both: 'export default { borbala, daniel, pomeranian };',
  },
];

/**
 * @param {Record<string, 'ours'|'theirs'|'both'>} selection hunk id -> choice
 */
export function isResolved(selection, hunks = HUNKS) {
  return hunks.every((hunk) => selection[hunk.id] === 'both');
}

/** How many hunks still have a side dropped. Drives the "still not compiling" hint. */
export function unresolvedCount(selection, hunks = HUNKS) {
  return hunks.filter((hunk) => selection[hunk.id] !== 'both').length;
}
