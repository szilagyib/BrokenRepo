import { describe, it, expect } from 'vitest';

import {
  CIRCUIT,
  evaluateGate,
  evaluateCircuit,
  isSolved,
  findSolutions,
} from '../src/logic/gates.js';
import {
  SECRET,
  textToBinary,
  binaryToText,
  normalizeAnswer,
  checkAnswer,
} from '../src/logic/binary.js';
import { SNIPPET, checkLine, isSelectable } from '../src/logic/bug.js';
import { HUNKS, isResolved, unresolvedCount } from '../src/logic/merge.js';

describe('gates', () => {
  it('evaluates each gate type', () => {
    expect(evaluateGate('AND', [true, true])).toBe(true);
    expect(evaluateGate('AND', [true, false])).toBe(false);
    expect(evaluateGate('OR', [false, true])).toBe(true);
    expect(evaluateGate('OR', [false, false])).toBe(false);
    expect(evaluateGate('XOR', [true, false])).toBe(true);
    expect(evaluateGate('XOR', [true, true])).toBe(false);
    expect(evaluateGate('NOT', [false])).toBe(true);
  });

  it('rejects an unknown gate type', () => {
    expect(() => evaluateGate('NAND', [true])).toThrow(/Unknown gate type/);
  });

  it('computes every node in the circuit', () => {
    const signals = evaluateCircuit(CIRCUIT, { A: true, B: false, C: true, D: true });
    expect(signals.g1).toBe(true); // XOR(A, B)
    expect(signals.g2).toBe(true); // AND(C, D)
    expect(signals.g3).toBe(false); // NOT(g1)
    expect(signals.g4).toBe(true); // OR(g2, g3)
    expect(signals.out).toBe(true);
  });

  it('cannot be solved by flipping a single input', () => {
    for (const name of CIRCUIT.inputs) {
      const state = { A: false, B: false, C: false, D: false, [name]: true };
      expect(isSolved(CIRCUIT, state), `flipping ${name} alone`).toBe(false);
    }
  });

  it('needs at least three inputs on', () => {
    const cheapest = Math.min(
      ...findSolutions(CIRCUIT).map((s) => Object.values(s).filter(Boolean).length)
    );
    expect(cheapest).toBe(3);
  });

  it('the NOT branch is a decoy — it never rescues a dark output', () => {
    for (const solution of findSolutions(CIRCUIT)) {
      // Every winning state has the decoy branch off, so g4 is carried by AND(C,D).
      expect(evaluateCircuit(CIRCUIT, solution).g3).toBe(false);
    }
  });

  it('is not solved by the all-off starting state', () => {
    expect(isSolved(CIRCUIT, { A: false, B: false, C: false, D: false })).toBe(false);
  });

  it('is not solved by the all-on state either', () => {
    expect(isSolved(CIRCUIT, { A: true, B: true, C: true, D: true })).toBe(false);
  });

  it('is solvable, but not trivially so', () => {
    const solutions = findSolutions(CIRCUIT);
    expect(solutions.length).toBeGreaterThan(0);
    // Solvable by hand, yet a minority of the 16 combinations — it takes a thought.
    expect(solutions.length).toBeLessThan(8);
  });

  it('every reported solution really lights the output', () => {
    for (const solution of findSolutions(CIRCUIT)) {
      expect(isSolved(CIRCUIT, solution)).toBe(true);
    }
  });

  it('only reads signals that are already computed', () => {
    const badCircuit = {
      inputs: ['A'],
      gates: [{ id: 'out', type: 'AND', in: ['A', 'ghost'] }],
      output: 'out',
    };
    expect(() => evaluateCircuit(badCircuit, { A: true })).toThrow(/before it was computed/);
  });
});

describe('binary transmission', () => {
  it('round-trips text through binary', () => {
    for (const word of Object.values(SECRET)) {
      expect(binaryToText(textToBinary(word))).toBe(word);
    }
  });

  it('encodes to 8-bit bytes', () => {
    expect(textToBinary('A')).toBe('01000001');
    expect(textToBinary('IGEN').split(' ')).toHaveLength(4);
  });

  it('rejects malformed bytes', () => {
    expect(() => binaryToText('0100')).toThrow(/Not an 8-bit byte/);
    expect(() => binaryToText('01000002')).toThrow(/Not an 8-bit byte/);
  });

  it('normalises accents, case and spacing', () => {
    expect(normalizeAnswer('  Igen ')).toBe('IGEN');
    expect(normalizeAnswer('szív')).toBe('SZIV');
  });

  it('accepts a forgiving answer', () => {
    expect(checkAnswer(' igen ', 'IGEN')).toBe(true);
    expect(checkAnswer('Love', 'LOVE')).toBe(true);
  });

  it('rejects a wrong or empty answer', () => {
    expect(checkAnswer('nem', 'IGEN')).toBe(false);
    expect(checkAnswer('', 'IGEN')).toBe(false);
    expect(checkAnswer('   ', 'IGEN')).toBe(false);
  });
});

describe('bug hunt', () => {
  it('accepts only the buggy line', () => {
    expect(checkLine(SNIPPET.buggyLine)).toBe(true);
    expect(checkLine(SNIPPET.buggyLine - 1)).toBe(false);
    expect(checkLine(1)).toBe(false);
  });

  it('points at a line that actually exists and contains the limit', () => {
    const line = SNIPPET.lines[SNIPPET.buggyLine - 1];
    expect(line).toBeDefined();
    expect(line).toContain('1000');
  });

  it('treats blank lines as not selectable', () => {
    expect(isSelectable('')).toBe(false);
    expect(isSelectable('  ')).toBe(false);
    expect(isSelectable('  let beats = 0;')).toBe(true);
  });
});

describe('merge conflict', () => {
  const pick = (choice) => Object.fromEntries(HUNKS.map((h) => [h.id, choice]));

  it('resolves only when every hunk keeps both sides', () => {
    expect(isResolved(pick('both'))).toBe(true);
    expect(isResolved(pick('ours'))).toBe(false);
    expect(isResolved(pick('theirs'))).toBe(false);
  });

  it('is not resolved while one hunk still drops a side', () => {
    const selection = pick('both');
    selection[HUNKS[1].id] = 'ours';
    expect(isResolved(selection)).toBe(false);
    expect(unresolvedCount(selection)).toBe(1);
  });

  it('counts down as hunks are resolved', () => {
    expect(unresolvedCount({})).toBe(HUNKS.length);
    expect(unresolvedCount(pick('both'))).toBe(0);
  });

  it('gives every hunk three distinct options', () => {
    for (const hunk of HUNKS) {
      const options = new Set([hunk.ours, hunk.theirs, hunk.both]);
      expect(options.size).toBe(3);
    }
  });
});
