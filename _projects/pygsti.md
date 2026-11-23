---
layout: software
title: pyGSTi
description: Maintainer of a Python package for quantum processor characterization
img:
importance: 2
category: software
development_status: active
---

[pyGSTi](https://github.com/sandialabs/pyGSTi) supports experiment design, model fitting, analysis, and reporting for quantum processor characterization.

**Role:** Maintainer since joining Sandia in 2023; most active contributor since 2024; over 100 merged pull requests.

### Quantum models and characterization

- **Leakage-aware gate set tomography:** Added [model construction, metrics, and reports](https://github.com/sandialabs/pyGSTi/pull/410) for population leaving a qubit's computational subspace; extended the infrastructure to [more general leakage spaces](https://github.com/sandialabs/pyGSTi/pull/707).
- **Mid-circuit measurements:** Added an [effect-then-gate parameterization](https://github.com/sandialabs/pyGSTi/pull/693) that separates outcome probabilities from post-measurement state changes.

### Differentiable simulation and GPU performance

- **PyTorch simulation:** Introduced the [PyTorch-backed forward simulator](https://github.com/sandialabs/pyGSTi/pull/390) and extended it to Lindblad and instrument models.
- **Circuit evaluation:** [Reworked the evaluation plan](https://github.com/sandialabs/pyGSTi/pull/906) to reuse circuit prefixes and suffixes and combine analytic derivatives with automatic differentiation.
- **Measured performance:** Reduced a warm Jacobian evaluation from **24.8 seconds to 120 milliseconds** on a GH200, for a fixed-layout benchmark with a six-level, 10,080-parameter model.

### Experiment design

- **Simultaneous tomography:** Added [designs that pack disjoint one- and two-qubit experiments](https://github.com/sandialabs/pyGSTi/pull/735) across a device.
- **Circuit budgets:** Added [D-optimal circuit selection](https://github.com/sandialabs/pyGSTi/pull/921) for reducing experiment designs to a specified budget.

### Maintenance

Optimizer behavior, derivatives, numerical correctness, tests, and releases across a codebase developed over more than a decade.

[Documentation](https://pygsti.readthedocs.io/).
