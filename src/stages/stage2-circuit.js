import { el, svg } from '../ui.js';
import { CIRCUIT, evaluateCircuit } from '../logic/gates.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

/** Hand-placed layout for this specific circuit. */
const POS = {
  A: [150, 60],
  B: [150, 140],
  C: [150, 250],
  D: [150, 330],
  g1: [330, 100],
  g2: [330, 290],
  g3: [490, 185],
  g4: [640, 250],
  out: [790, 140],
};

const HEART = [910, 140];
const INPUT_RADIUS = 26;
const GATE = { w: 100, h: 50 };
const VIEWBOX = '0 8 990 376';

const WIRES = [
  ['A', 'g1', -11],
  ['B', 'g1', 11],
  ['C', 'g2', -11],
  ['D', 'g2', 11],
  ['g1', 'g3', 0],
  ['g2', 'g4', 11],
  ['g3', 'g4', -11],
  ['g1', 'out', -11],
  ['g4', 'out', 11],
];

const GATE_IDS = new Set(CIRCUIT.gates.map((gate) => gate.id));

const rightEdge = (id) =>
  GATE_IDS.has(id)
    ? [POS[id][0] + GATE.w / 2, POS[id][1]]
    : [POS[id][0] + INPUT_RADIUS, POS[id][1]];

const leftEdge = (id, offset) => [POS[id][0] - GATE.w / 2, POS[id][1] + offset];

function wirePath(from, to, offset) {
  const [x1, y1] = rightEdge(from);
  const [x2, y2] = leftEdge(to, offset);
  const bend = Math.max(40, (x2 - x1) * 0.55);
  return `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`;
}

export function createStage({ t, solve, feedback }) {
  const state = { A: false, B: false, C: false, D: false };
  let done = false;

  const diagram = svg(`
    <svg class="circuit" viewBox="${VIEWBOX}" role="img"
         aria-label="${t('stage.2.title')}" preserveAspectRatio="xMidYMid meet">
      <defs>
        <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="heartFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffa8c5" />
          <stop offset="55%" stop-color="#ff6b9d" />
          <stop offset="100%" stop-color="#ffb86b" />
        </linearGradient>
      </defs>
      <g class="circuit__wires"></g>
      <g class="circuit__nodes"></g>
    </svg>
  `);

  const wireLayer = diagram.querySelector('.circuit__wires');
  const nodeLayer = diagram.querySelector('.circuit__nodes');

  for (const [from, to, offset] of WIRES) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('class', 'wire');
    path.setAttribute('d', wirePath(from, to, offset));
    path.dataset.source = from;
    wireLayer.append(path);
  }

  // Input toggles
  for (const name of CIRCUIT.inputs) {
    const [x, y] = POS[name];
    const group = document.createElementNS(SVG_NS, 'g');
    group.setAttribute('class', 'input');
    group.dataset.input = name;
    group.setAttribute('tabindex', '0');
    group.setAttribute('role', 'switch');
    group.setAttribute('aria-checked', 'false');
    group.setAttribute('aria-label', t(`stage.2.input.${name}`));
    // The transparent circle widens the tap target well past the visible ring.
    group.innerHTML = `
      <text class="input__label" x="${x - INPUT_RADIUS - 16}" y="${y + 5}"
            text-anchor="end">${t(`stage.2.input.${name}`)}</text>
      <circle class="input__hit" cx="${x}" cy="${y}" r="${INPUT_RADIUS + 12}" />
      <circle class="input__ring" cx="${x}" cy="${y}" r="${INPUT_RADIUS}" />
      <text class="input__bit" x="${x}" y="${y + 6}" text-anchor="middle">0</text>
    `;

    const toggle = () => setInput(name, !state[name]);
    group.addEventListener('click', toggle);
    group.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });

    nodeLayer.append(group);
  }

  // Gates
  for (const gate of CIRCUIT.gates) {
    const [x, y] = POS[gate.id];
    const group = document.createElementNS(SVG_NS, 'g');
    group.setAttribute('class', 'gate');
    group.dataset.gate = gate.id;
    group.innerHTML = `
      <rect class="gate__box" x="${x - GATE.w / 2}" y="${y - GATE.h / 2}"
            width="${GATE.w}" height="${GATE.h}" rx="12" />
      <text class="gate__label" x="${x}" y="${y + 5}" text-anchor="middle">${gate.type}</text>
    `;
    nodeLayer.append(group);
  }

  // Output heart
  const [heartX, heartY] = HEART;
  const heart = document.createElementNS(SVG_NS, 'g');
  heart.setAttribute('class', 'output');
  // The translate lives on the wrapper so the CSS heartbeat only has to animate scale.
  heart.innerHTML = `
    <g transform="translate(${heartX} ${heartY})">
      <path class="output__heart" d="M0 12 C -13 1, -8 -13, 0 -6 C 8 -13, 13 1, 0 12 Z" />
    </g>
    <text class="output__label" x="${heartX}" y="${heartY + 58}"
          text-anchor="middle">${t('stage.2.output')}</text>
  `;
  nodeLayer.append(heart);

  // out gate -> heart wire
  const finalWire = document.createElementNS(SVG_NS, 'path');
  finalWire.setAttribute('class', 'wire');
  finalWire.setAttribute(
    'd',
    `M ${POS.out[0] + GATE.w / 2} ${heartY} L ${heartX - 34} ${heartY}`
  );
  finalWire.dataset.source = 'out';
  wireLayer.append(finalWire);

  function setInput(name, value) {
    if (done) return;
    state[name] = value;
    render();

    const signals = evaluateCircuit(CIRCUIT, state);
    if (signals[CIRCUIT.output]) {
      done = true;
      diagram.classList.add('is-solved');
      nodeLayer
        .querySelectorAll('.input')
        .forEach((node) => node.setAttribute('tabindex', '-1'));
      feedback(t('stage.2.success'), 'success');
      solve();
    } else {
      feedback(t('stage.2.wrong'), 'idle');
    }
  }

  function render() {
    const signals = evaluateCircuit(CIRCUIT, state);

    nodeLayer.querySelectorAll('.input').forEach((node) => {
      const on = signals[node.dataset.input];
      node.classList.toggle('is-on', on);
      node.setAttribute('aria-checked', String(on));
      node.querySelector('.input__bit').textContent = on ? '1' : '0';
    });

    nodeLayer.querySelectorAll('.gate').forEach((node) => {
      node.classList.toggle('is-on', Boolean(signals[node.dataset.gate]));
    });

    wireLayer.querySelectorAll('.wire').forEach((node) => {
      node.classList.toggle('is-live', Boolean(signals[node.dataset.source]));
    });

    heart.classList.toggle('is-lit', Boolean(signals[CIRCUIT.output]));
  }

  render();

  return el('div', { class: 'stack' }, [
    el('div', { class: 'card circuit-card' }, [diagram]),
    el('p', { class: 'circuit-scroll fine', text: t('stage.2.scroll') }),
  ]);
}
