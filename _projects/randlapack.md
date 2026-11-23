---
layout: software
title: RandLAPACK
description: Co-lead developer of high-performance randomized numerical linear algebra algorithms
img:
importance: 2
category: software
development_status: active
---

I co-lead [RandLAPACK](https://github.com/BallisticLA/RandLAPACK/), which turns randomized numerical linear algebra methods into reusable high-performance algorithms. I've worked on the project since 2021, with particular attention to preconditioning, kernel matrices, and interfaces for matrices represented by their action on vectors. This lets an algorithm work with a sparse or implicitly defined matrix without first constructing a dense copy.

I added [SVD-based preconditioners for tall matrices](https://github.com/BallisticLA/RandLAPACK/pull/38) and extended [Nyström preconditioning to linear operators](https://github.com/BallisticLA/RandLAPACK/pull/51). I later replaced inheritance-based symmetric-operator interfaces with [C++20 concepts](https://github.com/BallisticLA/RandLAPACK/pull/97), and added [randomly pivoted Cholesky and positive-definite kernel support](https://github.com/BallisticLA/RandLAPACK/pull/100). Together, these changes connect low-rank approximation to iterative solution methods while letting callers supply their own matrix representations.

My role also includes integrating collaborators' research code. In 2026, I split Maksim Melnichenko's operator-based randomized SVD and adaptive block Krylov work into [separately reviewable](https://github.com/BallisticLA/RandLAPACK/pull/180) [library changes](https://github.com/BallisticLA/RandLAPACK/pull/185), adding correctness tests and fixing integration issues. That work included [residual diagnostics](https://github.com/BallisticLA/RandLAPACK/pull/177) checked against independent arithmetic, plus tests of sparse operators, memory layouts, numerical rank, and failure handling. RandLAPACK builds on [RandBLAS]({{ '/projects/randblas/' | relative_url }}); our [monograph](https://arxiv.org/abs/2302.11474) develops their shared mathematical and software foundations.
