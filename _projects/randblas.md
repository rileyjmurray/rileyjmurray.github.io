---
layout: page
title: RandBLAS
description: A C++ library for sketching in numerical linear algebra
img:
importance: 1
category: software
---

[RandBLAS](https://github.com/BallisticLA/RandBLAS) is a C++ library that gives users access to high-performance randomized sketching operators built on the same design principles as the BLAS. I lead its development; version 1.0 shipped in September 2024 and 1.1 (with expanded sparse support) followed in November 2025.

The library supports sparse matrix multiplication and triangular solves across CSC/CSR sparse formats and row-major or column-major dense layouts. Random number generation is invariant to the number of threads. Its tests include statistical checks of the random operators.

See the companion monograph, [_Randomized Numerical Linear Algebra: A Perspective on the Field With an Eye to Software_](https://arxiv.org/abs/2302.11474), for the broader picture of what RandBLAS fits into. The monograph is in revision under contract with SIAM Books.
