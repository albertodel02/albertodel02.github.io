---
title: "Meta-Learning Model Predictive Control"
excerpt: "Semester project, Automatic Control Laboratory, ETH Zurich: meta-learning for data-driven MPC of energy hubs.<br/><img src='/images/eh.png' width='300'>"
collection: portfolio
---

I developed meta-learning algorithms for data-driven Model Predictive
Control (MPC), with a focus on robust adaptation under model degradation and
changing environmental conditions for MPC-regulated energy dispatch problems.
The approach combines Learning MPC with differentiable optimization to
exploit local sensitivities of the optimal control solution with respect to
system parameters. By differentiating through the MPC optimization problem,
I enabled gradient-based updates of value-function components, allowing
lightweight offline value-function adaptation.

I demonstrated the effectiveness of the proposed algorithms through
extensive simulation studies in Python, using CVXPY for modeling,
CVXPYLayers for differentiable optimization and JAX for automatic
differentiation.

This work is currently being finalized for publication.
