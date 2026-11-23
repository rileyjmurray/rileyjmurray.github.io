---
layout: software
title: RandBLAS
description: A C++ library for sketching in numerical linear algebra
img:
importance: 1
category: software
development_status: active
---

I lead development of [RandBLAS](https://github.com/BallisticLA/RandBLAS), a C++ library for the random dimension-reduction operations used in randomized numerical linear algebra. My contributions run from the [early sparse-sketching implementation](https://github.com/BallisticLA/RandBLAS/pull/1) through the public API, memory management, documentation, and releases. RandBLAS 1.0 shipped in September 2024; version 1.1, with expanded sparse support, followed in November 2025.

A central design problem is making random operators behave consistently when an algorithm accesses them in pieces or changes its parallel execution. I developed APIs for dense and sparse sketching, including [generating only a requested submatrix](https://github.com/BallisticLA/RandBLAS/pull/174). More recently, I directed and reviewed [parallel sparse sampling](https://github.com/BallisticLA/RandBLAS/pull/196) that assigns random numbers to logical parts of the operator: changing the OpenMP thread count leaves both the sampled operator and the returned random-number state unchanged.

I've worked on sparse multiplication kernels and their performance, and brought Parth Nobel's sparse triangular-solve kernels into the [public API](https://github.com/BallisticLA/RandBLAS/pull/127), adding interface checks and tests. Testing the random operators requires checking their distributions as well as their arithmetic; I added [statistical testing infrastructure](https://github.com/BallisticLA/RandBLAS/pull/101) alongside numerical tests. The companion [monograph](https://arxiv.org/abs/2302.11474), now in revision under contract with SIAM Books, explains the algorithms and software design that motivate this work.
