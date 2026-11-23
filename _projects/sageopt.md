---
layout: software
title: sageopt
description: A Python package for SAGE relaxations in signomial and polynomial optimization
img:
importance: 5
category: software
development_status: maintenance
---

I created [sageopt](https://github.com/rileyjmurray/sageopt) during my PhD to make our work on signomial and polynomial optimization usable in computational experiments. These problems are generally nonconvex. Sageopt constructs convex relaxations using SAGE certificates of nonnegativity, giving users lower bounds on the optimum and tools for recovering feasible solutions. Comparing the two provides a way to assess an optimality gap.

My contributions span the symbolic representations of signomials and polynomials, construction of the relaxations, and the numerical work needed to recover solutions. For example, I developed [solution-recovery routines](https://github.com/rileyjmurray/sageopt/commit/235d574b21) and revised the [array-backed symbolic representation](https://github.com/rileyjmurray/sageopt/commit/6a3d015d41) used in their arithmetic. The package implements methods from [my thesis](https://thesis.library.caltech.edu/14092/) and our papers on relative-entropy relaxations.

I also developed the package's conic modeling infrastructure, Coniclifts, which translates these constructions into solver-ready problems. That work included [CVXPY interoperability](https://github.com/rileyjmurray/sageopt/commit/a0a5cbc120), solver interfaces, tests, and documentation. Subsequent maintenance has included dependency compatibility, a migration to pytest, and fixes to problem compilation.

Documentation: <https://rileyjmurray.github.io/sageopt/>.
