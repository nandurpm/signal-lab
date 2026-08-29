# Signal Visualization Lab

**Signal Visualization Lab** is a portable browser-based educational laboratory for sine, square, triangle, sawtooth, PWM, AM, FM, sampling, aliasing, and simple low-pass/high-pass filtering. It separates deterministic signal-generation mathematics from the local canvas renderer.

> **Educational boundary:** The charts use discrete numerical examples and a basic first-order filter model. They are not calibrated measurements, SPICE simulation, RF prediction, or circuit-design verification.

| Feature | Local behavior |
|---|---|
| Waveforms | Generates sine, square, triangle, sawtooth, PWM, AM, and FM examples. |
| Controls | Adjusts amplitude, frequency, phase, duty cycle, sampling, modulation, carrier, signal, and cutoff values. |
| Sampling and aliasing | Draws samples and displays the simple alias-frequency calculation. |
| Filtering | Applies a first-order numerical low-pass or high-pass example to sampled points. |
| Learning aids | Shows formula, parameters, presets, beginner explanations, and a large waveform chart. |

## Local Linux and Windows use

Install **Node.js 22+** and pnpm. This is a portable local application, not a hosted service or native installer, and has no public website URL.

| Task | Linux / macOS shell | Windows PowerShell or Command Prompt |
|---|---|---|
| Generate demo lab | `./run-local.sh demo --out reports/demo` | `run-local.cmd demo --out reports\demo` |
| Inspect sample points | `./run-local.sh sample --waveform sine --frequency 11 --sampling-frequency 14` | `run-local.cmd sample --waveform sine --frequency 11 --sampling-frequency 14` |
| Serve lab on a chosen local port | `./run-local.sh serve reports/demo --port=4065` | `run-local.cmd serve reports\demo --port=4065` |

The report server binds only to `127.0.0.1`; open the printed URL on the same computer.

## Validation

```bash
pnpm install
pnpm test
pnpm check
pnpm demo
```

Tests cover waveform formulas, parameter validation, sampling, aliasing, first-order filter behavior, and the rendering-control contract.

## License

MIT.

## Live Render Demo

A responsive, synthetic/demo report is available at [https://signal-lab.onrender.com](https://signal-lab.onrender.com). The hosted view is read-only and preserves the repository's documented local-first boundaries.

<!-- render-live-url:https://signal-lab.onrender.com -->

<!-- clear-use-guide -->
## Clear use guide

### Install

Use Node.js 22 or newer, clone this repository, and install its dependencies:

```bash
git clone https://github.com/nandurpm/signal-lab.git
cd signal-lab
pnpm install
```

### Open it locally

Start the local web/report server:

```bash
pnpm start
```

Then open the URL printed by the terminal. The production report hosts use http://localhost:4080 unless a different PORT value is set. To choose another port, use PORT=5050 pnpm start on Linux/macOS or set PORT=5050 && pnpm start in Windows Command Prompt.


### Use the hosted version

**Live URL:** [https://signal-lab.onrender.com](https://signal-lab.onrender.com)

The hosted version is a browser-friendly report or application view. It runs on Render’s free tier, so the first request after inactivity can take longer while the instance starts.

### Windows and Linux

The same Node.js commands work in Windows PowerShell, Windows Command Prompt, and a Linux terminal. Use the platform-specific port command above only when you need a non-default local port.

### Important scope

This project follows its existing local-first and read-only boundaries. Demo/report content is generated or supplied through the documented local workflow; a hosted page does not provide hidden access to your device, private files, hardware, accounts, or network.

## Project structure

| Path | Responsibility |
|---|---|
| [`notes/`](notes/README.md) | Contains design verification notes and screenshots that support maintainers but are not loaded by the application at runtime. |
| [`src/`](src/README.md) | Contains the production implementation of Signal Visualization Lab: command handling, domain rules, storage, reports, and local serving as applicable. |
| [`tests/`](tests/README.md) | Contains automated regression tests for Signal Visualization Lab's public behavior and important safety constraints. |

Important root files include `package.json` for supported commands, `run-local.sh` and `run-local.cmd` where present for platform launchers, and this README as the primary developer entry point.

## Documentation map

- [`notes/README.md`](notes/README.md) — Contains design verification notes and screenshots that support maintainers but are not loaded by the application at runtime.
- [`src/README.md`](src/README.md) — Contains the production implementation of Signal Visualization Lab: command handling, domain rules, storage, reports, and local serving as applicable.
- [`tests/README.md`](tests/README.md) — Contains automated regression tests for Signal Visualization Lab's public behavior and important safety constraints.

