---
layout: software
title: CVXPY
description: Core developer and steering committee member
img:
importance: 3
category: software
development_status: active
---

I've contributed to [CVXPY](https://www.cvxpy.org/) since 2018, became its third core developer in 2019, and sit on its steering committee. My work connects the modeling language users write to the conic optimization problems that solvers receive. I wrote the [MOSEK interface for CVXPY 1.0](https://github.com/cvxpy/cvxpy/pull/435), then [rewrote it around dualization and slack-variable reductions](https://github.com/cvxpy/cvxpy/pull/1103) to avoid unnecessarily large solver formulations, particularly for semidefinite and exponential-cone problems.

I've also extended what users can express. I introduced [support functions of implicitly defined convex sets](https://github.com/cvxpy/cvxpy/pull/860) and [power-cone constraints](https://github.com/cvxpy/cvxpy/pull/1211), including the reductions needed to pass higher-dimensional power cones to existing solvers. Later work included [extending quantum-information functionality to Hermitian inputs](https://github.com/cvxpy/cvxpy/pull/1978) and adding a [C++ extension for sparse Cholesky factorization](https://github.com/cvxpy/cvxpy/pull/2125), so sparse positive-definite matrices could be factored without a dense eigendecomposition.

Maintaining CVXPY has also meant working on its releases, tests, documentation, and contributor community. I led the adoption of semantic versioning with CVXPY 1.2.0 and mentored a project in its first Google Summer of Code in 2022. I coauthored [_CVXPY 1.9: Recent Advances in Optimization Modeling Software_](https://arxiv.org/abs/2606.14891), which describes advances from versions 1.1 through 1.9.
