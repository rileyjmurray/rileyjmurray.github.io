---
layout: software
title: pyGSTi
description: Maintainer of a Python package for quantum processor characterization
img:
importance: 4
category: software
development_status: active
---

I've maintained [pyGSTi](https://github.com/sandialabs/pyGSTi) since joining Sandia in 2023. The package supports experiment design, model fitting, analysis, and reporting for quantum processor characterization. My work combines new characterization methods with changes to the numerical machinery underneath them, in a codebase developed over more than a decade. I've contributed over 100 merged pull requests and have been its most active contributor since 2024.

One sustained effort is [leakage-aware gate set tomography](https://github.com/sandialabs/pyGSTi/pull/410): fitting models that describe population leaving a qubit's intended computational subspace, then analyzing those models with appropriate metrics and reports. I extended that infrastructure to [more general leakage spaces](https://github.com/sandialabs/pyGSTi/pull/707) and added an [effect-then-gate parameterization of mid-circuit measurements](https://github.com/sandialabs/pyGSTi/pull/693), separating outcome probabilities from the state changes that follow a measurement.

I introduced the [PyTorch-backed forward simulator](https://github.com/sandialabs/pyGSTi/pull/390), extended it to Lindblad and instrument models, and worked on GPU performance. A later [evaluation-plan rewrite](https://github.com/sandialabs/pyGSTi/pull/906) reuses circuit prefixes and suffixes and combines analytic derivatives with automatic differentiation. On a fixed-layout benchmark with a six-level, 10,080-parameter model, it reduced a warm Jacobian evaluation from 24.8 seconds to 120 milliseconds on a GH200.

I've also added [simultaneous tomography experiment designs](https://github.com/sandialabs/pyGSTi/pull/735), which pack disjoint one- and two-qubit experiments across a device, and [D-optimal circuit selection](https://github.com/sandialabs/pyGSTi/pull/921) for reducing designs to a circuit budget. Alongside these features, I work on optimizer behavior, derivatives, numerical correctness, testing, and releases.

Documentation: <https://pygsti.readthedocs.io/>.
