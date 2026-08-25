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
