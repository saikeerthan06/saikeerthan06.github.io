---
title: ML training platform
date: "2025-08"
order: 11
topics: [ai, software]
category: AI & application development
summary: A group project connecting dataset upload, model training, and inference in one application.
card:
  description: "Our team brought upload, training and inference into one app."
preview:
  intro: "Our group at Nanyang Polytechnic brought dataset upload, model training and inference into one application."
  heading: "How it works"
  body: "Users upload a dataset and choose training parameters, then train a model and run inference from the same interface. Our project used Docker and Kubernetes for containerisation and orchestration."
  image: ../../assets/ml-architecture.png
  alt: "Deployment workflow for the team’s Docker and Kubernetes setup."
  caption: "The platform’s deployment workflow."
tags: [Docker, Kubernetes, Machine learning]
cover:
  src: ../../assets/ml-platform.png
  alt: Annotated application screenshot showing dataset upload, training, inference, and service status.
  caption: The data upload, training, and inference workflow.
gallery:
  - src: ../../assets/ml-platform.png
    alt: Annotated user interface with dataset upload, model training, inference, and service health indicators.
    caption: A single interface for the machine learning workflow.
  - src: ../../assets/ml-architecture.png
    alt: Deployment workflow from starting Minikube and building images to testing and observability.
    caption: The project’s Kubernetes deployment workflow.
---

## Overview

For this group project at Nanyang Polytechnic, we brought a machine learning workflow into an application using Docker and Kubernetes. Users could upload their own dataset, choose training parameters, train a model, and run inference.

## Project scope

The assignment combined application development with containerisation and orchestration. The interface connects the stages of the workflow, while the deployment diagram documents the Kubernetes setup.

## How it works

1. Upload a dataset to the application.
2. Choose the parameters for training.
3. Train the machine learning model.
4. Run inference on a dataset through the same interface.
