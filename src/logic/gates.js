/**
 * Stage 2 — logic gate circuit.
 * The player toggles four inputs until the output lights up the heart.
 */

/**
 * out = XOR(A,B) AND (AND(C,D) OR NOT(XOR(A,B)))
 *
 * The NOT branch is a decoy: whenever g1 is true it contributes nothing, so the
 * circuit reduces to XOR(A,B) AND C AND D. Seeing that is the puzzle.
 */
export const CIRCUIT = {
  inputs: ['A', 'B', 'C', 'D'],
  gates: [
    { id: 'g1', type: 'XOR', in: ['A', 'B'] },
    { id: 'g2', type: 'AND', in: ['C', 'D'] },
    { id: 'g3', type: 'NOT', in: ['g1'] },
    { id: 'g4', type: 'OR', in: ['g2', 'g3'] },
    { id: 'out', type: 'AND', in: ['g1', 'g4'] },
  ],
  output: 'out',
};

export function evaluateGate(type, inputs) {
  switch (type) {
    case 'AND':
      return inputs.every(Boolean);
    case 'OR':
      return inputs.some(Boolean);
    case 'XOR':
      return inputs.filter(Boolean).length % 2 === 1;
    case 'NOT':
      return !inputs[0];
    default:
      throw new Error(`Unknown gate type: ${type}`);
  }
}

/**
 * Evaluates every node in the circuit.
 * @returns {Record<string, boolean>} signal value for each input and gate id
 */
export function evaluateCircuit(circuit, inputState) {
  const signals = {};
  for (const name of circuit.inputs) {
    signals[name] = Boolean(inputState[name]);
  }
  for (const gate of circuit.gates) {
    const values = gate.in.map((ref) => {
      if (!(ref in signals)) {
        throw new Error(`Signal "${ref}" read before it was computed`);
      }
      return signals[ref];
    });
    signals[gate.id] = evaluateGate(gate.type, values);
  }
  return signals;
}

export function isSolved(circuit, inputState) {
  return evaluateCircuit(circuit, inputState)[circuit.output] === true;
}

/** Every input combination that lights up the output. Used by tests and the hint. */
export function findSolutions(circuit) {
  const names = circuit.inputs;
  const found = [];
  for (let mask = 0; mask < 2 ** names.length; mask++) {
    const state = {};
    names.forEach((name, i) => {
      state[name] = Boolean(mask & (1 << i));
    });
    if (isSolved(circuit, state)) found.push(state);
  }
  return found;
}
