---
layout: software
title: CVXPY
description: Core developer and steering committee member
img:
importance: 1
category: software
development_status: active
---

[CVXPY](https://www.cvxpy.org/) is a Python modeling language for convex optimization.

**Role:** Contributor since 2018; third core developer since 2019; steering committee member.

### Solver interfaces and conic formulations

- **MOSEK integration:** Wrote the [CVXPY 1.0 interface](https://github.com/cvxpy/cvxpy/pull/435), including exponential cones, mixed-integer optimization, and semidefinite dual recovery. Later [rewrote its conic formulations](https://github.com/cvxpy/cvxpy/pull/1103) around dualization for continuous problems and slack variables for mixed-integer problems, reducing unnecessary solver variables.
- **Custom linear algebra:** Exposed [custom KKT solvers in CVXOPT](https://github.com/cvxpy/cvxpy/pull/1064).
- **Solver status handling:** Added [“infeasible or unbounded” status](https://github.com/cvxpy/cvxpy/pull/1535) and optional re-solving of ambiguous GUROBI/CPLEX results.
- **Constraint API:** Introduced [NonNeg](https://github.com/cvxpy/cvxpy/pull/1020) to align the compiler's constraint representation with solver data, then [deprecated NonPos](https://github.com/cvxpy/cvxpy/pull/2155) in its favor.

### Modeling language and compiler

- **Support functions:** Added [convex functions defined from implicitly represented sets](https://github.com/cvxpy/cvxpy/pull/860).
- **Power cones:** Added [three-dimensional and N-dimensional constraints](https://github.com/cvxpy/cvxpy/pull/1211), including decomposition into solver-supported cones.
- **Kronecker products:** Extended [`kron` to accept a variable expression in either argument](https://github.com/cvxpy/cvxpy/pull/1643) when the other is constant, including new C++ canonicalization operators.
- **Smaller semidefinite formulations:** [Reduced auxiliary variables and equalities](https://github.com/cvxpy/cvxpy/pull/882) for nuclear norm, spectral norm, largest eigenvalue, and matrix-fraction expressions.

### Numerical reliability and solver testing

- **Sparse Cholesky:** Added a [pybind11/Eigen extension and quadratic-form integration](https://github.com/cvxpy/cvxpy/pull/2125), avoiding dense eigendecomposition for real sparse definite matrices.
- **Semidefiniteness checks:** [Corrected eigenvalue-based checks](https://github.com/cvxpy/cvxpy/pull/1456) and added a [Gershgorin test before iterative eigenvalue calculation](https://github.com/cvxpy/cvxpy/pull/1534).
- **Geometric means:** Fixed [recursive dyadic completion in canonicalization](https://github.com/cvxpy/cvxpy/pull/1688).
- **Conic solver tests:** [Redesigned the shared framework](https://github.com/cvxpy/cvxpy/pull/910) for checking primal solutions, dual values, and complementary slackness. Fixed exponential/SOC dual recovery and added [vectorization and axis-dependent tests](https://github.com/cvxpy/cvxpy/pull/949).
- **Composition rules:** Required [explicit elementwise monotonicity rules for affine atoms](https://github.com/cvxpy/cvxpy/pull/3639) and corrected sign-dependent cumulative-product behavior.

### Releases, documentation, and community

- **Packaging:** Helped establish [Windows builds](https://github.com/cvxpy/cvxpy/pull/485), added [Windows wheel deployment](https://github.com/cvxpy/cvxpy/pull/734) and [macOS wheels](https://github.com/cvxpy/cvxpy/pull/760), and worked on Apple Silicon compatibility.
- **Language migration:** Led the [transition from `*` to `@` for matrix multiplication](https://github.com/cvxpy/cvxpy/pull/926) across code, tests, and documentation.
- **Release engineering:** Introduced [semantic-versioning infrastructure for the 1.2 series](https://github.com/cvxpy/cvxpy/pull/1598).
- **Documentation:** Expanded guidance on [reductions and compatibility boundaries](https://github.com/cvxpy/cvxpy/pull/1670), [atom/problem APIs](https://github.com/cvxpy/cvxpy/pull/1731), and [complex functions and sign rules](https://github.com/cvxpy/cvxpy/pull/1732).
- **Community and research:** Mentored a project in CVXPY's first Google Summer of Code in 2022; coauthored [_CVXPY 1.9: Recent Advances in Optimization Modeling Software_](https://arxiv.org/abs/2606.14891).

### Complex and quantum-information optimization

- **Hermitian variables:** [Removed redundant real parameters](https://github.com/cvxpy/cvxpy/pull/1976) and preserved symmetric/skew-symmetric structure through complex-to-real conversion.
- **Entropy modeling:** Extended [operator-relative-entropy constraints and von Neumann entropy to Hermitian inputs](https://github.com/cvxpy/cvxpy/pull/1978). Replaced an expensive semidefinite formulation of scalar entropy quadrature terms with second-order cones.
- **Dual recovery:** Fixed [constraint-identity preservation](https://github.com/cvxpy/cvxpy/pull/1987) and [handling of absent solver duals](https://github.com/cvxpy/cvxpy/pull/1551) in complex models.
- **Validation and documentation:** Tightened [domain checks and evaluation tolerances](https://github.com/cvxpy/cvxpy/pull/2847) for quantum-information functions.
