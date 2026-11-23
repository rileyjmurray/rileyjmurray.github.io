---
layout: software
title: TNPG
description: Formalization workflows and numerical software assessment
img:
importance: 5
category: software
development_status: active
---

[The Numerical Proving Ground (TNPG)](https://tnpg.io/) develops tools for assessing numerical software against explicit specifications. I develop its formalization harness and coauthored the [paper](https://arxiv.org/abs/2611.21570) describing VSCL and VERNA.

### Formalization harness

- **Agent workflow:** Develop tooling that turns claims from books and research papers into Lean proof tasks, with separate roles for generation, source-faithfulness review, proof verification, and library organization.
- **Proof acceptance:** Require Lean compilation, agreement with the reviewed target and definitions, and permitted-axiom checks. Retain proof receipts and distinguish accepted results from unfinished or weakened claims.
- **Source coverage:** Track the claims within an agreed scope, including assumptions in proofs and surrounding text. Independent reviews check both the formal statements and coverage of the source.
- **Reusable mathematics:** Support construction of [VSCL](https://github.com/the-numerical-proving-ground/lean-computational-mathematics), a Lean library covering numerical analysis and its foundations, including rounding error, matrix algorithms, optimization, and probability.

### VERNA and adversarial kernel assessment

- **Research direction:** VERNA (Verification Engine for Reliable Numerical Algorithms) is designed to use formalized analysis to guide kernel assessment: identify the algorithm and arithmetic, test its specification, and record the evidence.
- **Audit foundation:** Maksim Melnichenko's adversarial audit harness tests QR, Cholesky, and symmetric-eigendecomposition submissions on new legal inputs using the competitions' archived official checkers. It records inputs, kernel and checker hashes, execution environments, and outcomes, with fresh-process confirmation of failures.
- **Current scope:** The kernel audits provide an implemented foundation for the testing step. Connecting formal guarantees to compiled kernel behavior remains research in progress.

Public results: [GPU kernel audit records](https://github.com/the-numerical-proving-ground/gpumode-kernel-audit-2026).
