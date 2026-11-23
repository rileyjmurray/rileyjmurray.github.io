---
layout: page
title: RandLAPACK
description: Co-lead developer of high-performance randomized numerical linear algebra algorithms
img:
importance: 2
category: software
---

I co-lead development of [RandLAPACK](https://github.com/BallisticLA/RandLAPACK/), a library of high-performance randomized numerical linear algebra algorithms, which I have worked on since 2021.

Its algorithms include truncated SVD through subspace iteration and Krylov methods, full QR decomposition with and without pivoting, randomized preconditioners for dense and sparse matrices, and block Krylov linear solvers. The library supports kernel matrices and abstract linear operators.

RandLAPACK builds on [RandBLAS]({{ '/projects/randblas/' | relative_url }}). The companion [monograph](https://arxiv.org/abs/2302.11474) connects the algorithms to their mathematical foundations and software design.
