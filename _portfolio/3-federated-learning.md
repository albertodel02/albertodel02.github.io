---
title: "Federated Learning for Financial Forecasting"
excerpt: "Privacy-preserving federated learning of LSTM classifiers for volatility prediction. Accepted at the Computing Conference, London, 2026.<br/><img src='/images/fl_financial.png' width='300'>"
collection: portfolio
---

Implemented federated learning algorithms for financial time-series
forecasting, focusing on privacy-preserving collaboration under data
heterogeneity and client variability. The framework applies Federated
Averaging to train shared LSTM classifiers for binary volatility prediction
without sharing raw data.

Performance was evaluated against centralized and single-agent baselines
under IID and non-IID data, client heterogeneity, differential privacy and
personalization. Federated learning approaches centralized performance while
clearly outperforming isolated local models.

Implemented in Python with PyTorch and the Flower federated learning
framework. Accepted for publication at the Computing Conference, London,
July 2026: [paper on arXiv](https://arxiv.org/abs/2509.16393).
