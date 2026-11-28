---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

[Download the CV as PDF]({{ base_path }}/files/Alberto_De_Luca_CV.pdf)

Education
======
* **Visiting student**, Tsinghua University, Beijing, Fall 2026
  * Master's thesis: policy gradient adaptive control for grid-forming converters
* **MSc in Robotics, Systems and Control**, ETH Zurich, Sept 2024 – present
  * Relevant coursework: Model Predictive Control, Probabilistic AI, Distributed Optimization
  * GPA: 5.4/6
* **BSc in Automation Engineering**, Politecnico di Milano, Sept 2021 – July 2024
  * Relevant coursework: Control Theory, Foundations of Robotics, Circuit Theory, Electrical Machines and Drives
  * Final grade: 110 cum laude

Experience
======
* **Research Intern**, ABB, Germany, March 2026
  * Simulation and stability analysis framework in Julia for converter-based power grids, with AC and DC models
  * Differentiable optimization-based tuning of controller parameters to enhance grid passivity
  * Validation on realistic converter models over arbitrary frequency ranges of interest
* **Control Engineer**, SAPIENS Robotic Hand Prosthesis, Politecnico di Milano, April 2023 – July 2024
  * Real-time control software for microcontrollers in C++; system modeling and simulation in MATLAB/Simulink
* **Industrial Intern**, Ortoverde, Aug 2021 – Sept 2021
  * Collection and analysis of production data; machine adjustments that reduced material waste by 10%

Skills
======
* **Programming:** Python, C++, MATLAB, Simulink, Bash, Julia
* **Robotics and control:** state estimation, MPC, acausal modeling, nonlinear and optimal control
* **Machine learning:** PyTorch, JAX, NumPy
* **Tools:** Linux, Git, Docker, LaTeX, OpenCV, CVXPY, JuMP

Publications
======
  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

Honors and awards
======
* **Lead The Future Mentorship**, 2023 – present: mentorship programme for STEM excellence in Italy (13% admission rate)
* **Best freshmen award**, Politecnico di Milano, 2022
