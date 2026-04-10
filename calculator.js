'use strict';

const display = {
  current: document.getElementById('current'),
  expression: document.getElementById('expression'),
};

const state = {
  current: '0',       // number shown in big display
  previous: null,     // left-hand operand (string)
  operator: null,     // pending operator (+, -, *, /)
  justEvaled: false,  // true right after pressing =
};

// ── Formatting ────────────────────────────────────────────────────────────────

function formatNumber(value) {
  const num = parseFloat(value);
  if (isNaN(num)) return value;

  // Avoid scientific notation for reasonable sizes
  if (Math.abs(num) > 1e15) return 'Error';

  // Trim floating-point noise (e.g. 0.1 + 0.2)
  const rounded = parseFloat(num.toPrecision(12)).toString();
  return rounded;
}

function updateDisplay() {
  const text = state.current;
  display.current.textContent = text;
  display.current.classList.toggle('shrink', text.length > 9);

  if (state.operator && state.previous !== null) {
    const opSymbol = { '+': '+', '-': '−', '*': '×', '/': '÷' }[state.operator];
    display.expression.textContent = `${state.previous} ${opSymbol}`;
  } else {
    display.expression.textContent = '';
  }
}

// ── Actions ───────────────────────────────────────────────────────────────────

function inputDigit(digit) {
  if (state.justEvaled) {
    // Start fresh after =
    state.current = digit;
    state.justEvaled = false;
  } else if (state.current === '0') {
    state.current = digit;
  } else if (state.current.length >= 12) {
    return; // max digits
  } else {
    state.current += digit;
  }
}

function inputDot() {
  if (state.justEvaled) {
    state.current = '0.';
    state.justEvaled = false;
    return;
  }
  if (!state.current.includes('.')) {
    state.current += '.';
  }
}

function inputOperator(op) {
  if (state.current === 'Error') return;

  if (state.operator && !state.justEvaled) {
    // Chain: evaluate the pending operation first
    calculate();
  }

  state.previous = state.current;
  state.operator = op;
  state.justEvaled = false;

  // Visually highlight active operator button
  highlightOperator(op);
}

function calculate() {
  if (state.operator === null || state.previous === null) return;

  const a = parseFloat(state.previous);
  const b = parseFloat(state.current);
  let result;

  switch (state.operator) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/':
      result = b === 0 ? 'Error' : a / b;
      break;
    default: return;
  }

  state.current = result === 'Error' ? 'Error' : formatNumber(String(result));
  state.previous = null;
  state.operator = null;
  state.justEvaled = true;

  clearOperatorHighlight();
}

function clear() {
  state.current = '0';
  state.previous = null;
  state.operator = null;
  state.justEvaled = false;
  clearOperatorHighlight();
}

function toggleSign() {
  if (state.current === '0' || state.current === 'Error') return;
  state.current = state.current.startsWith('-')
    ? state.current.slice(1)
    : '-' + state.current;
}

function percent() {
  if (state.current === 'Error') return;
  const value = parseFloat(state.current);
  if (isNaN(value)) return;

  if (state.operator && state.previous !== null) {
    // e.g. 200 + 10% → 200 + 20
    state.current = formatNumber(String((parseFloat(state.previous) * value) / 100));
  } else {
    state.current = formatNumber(String(value / 100));
  }
}

// ── Operator button highlight ─────────────────────────────────────────────────

function highlightOperator(op) {
  clearOperatorHighlight();
  const symbol = { '+': '+', '-': '−', '*': '×', '/': '÷' }[op];
  document.querySelectorAll('.btn--op').forEach((btn) => {
    if (btn.textContent === symbol) btn.classList.add('active');
  });
}

function clearOperatorHighlight() {
  document.querySelectorAll('.btn--op').forEach((btn) => btn.classList.remove('active'));
}

// ── Event wiring ──────────────────────────────────────────────────────────────

document.querySelector('.keypad').addEventListener('click', (e) => {
  const btn = e.target.closest('.btn');
  if (!btn) return;

  const action = btn.dataset.action;
  const value = btn.dataset.value;

  switch (action) {
    case 'digit':    inputDigit(value); break;
    case 'dot':      inputDot(); break;
    case 'operator': inputOperator(value); break;
    case 'equals':   calculate(); break;
    case 'clear':    clear(); break;
    case 'sign':     toggleSign(); break;
    case 'percent':  percent(); break;
  }

  updateDisplay();
});

// ── Keyboard support ──────────────────────────────────────────────────────────

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.key >= '0' && e.key <= '9') {
    inputDigit(e.key);
  } else if (e.key === '.') {
    inputDot();
  } else if (['+', '-', '*', '/'].includes(e.key)) {
    inputOperator(e.key);
  } else if (e.key === 'Enter' || e.key === '=') {
    calculate();
  } else if (e.key === 'Escape') {
    clear();
  } else if (e.key === 'Backspace') {
    if (!state.justEvaled && state.current !== '0' && state.current !== 'Error') {
      state.current = state.current.length > 1
        ? state.current.slice(0, -1)
        : '0';
      updateDisplay();
    }
    return;
  } else if (e.key === '%') {
    percent();
  } else {
    return;
  }

  updateDisplay();
});

// ── Init ──────────────────────────────────────────────────────────────────────

updateDisplay();
