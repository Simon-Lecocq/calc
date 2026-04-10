# Calculator

A clean, minimal web calculator built with vanilla HTML, CSS, and JavaScript — no dependencies, no build step.

## Features

- Basic arithmetic: addition, subtraction, multiplication, division
- Percentage (`%`) — context-aware (e.g. `200 + 10%` → `220`)
- Toggle sign (`+/−`)
- Chained operations (e.g. `2 + 3 * 4` evaluates left-to-right)
- Floating-point noise correction (`0.1 + 0.2 = 0.3`)
- Division by zero protection (`Error`)
- Expression preview in the secondary display line
- Active operator highlight
- Full keyboard support

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0`–`9` | Digit input |
| `.` | Decimal point |
| `+` `-` `*` `/` | Operators |
| `Enter` or `=` | Equals |
| `Backspace` | Delete last digit |
| `%` | Percent |
| `Escape` | Clear (AC) |

## Project Structure

```
calc/
├── index.html       # Markup
├── style.css        # Styles
├── calculator.js    # Logic
└── README.md
```

## Usage

Open `index.html` in any modern browser — no server or build tool required.

```bash
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```
