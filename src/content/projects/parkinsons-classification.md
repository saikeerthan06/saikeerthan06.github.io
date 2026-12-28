---
title: Parkinson’s classification
date: "2024-08"
order: 12
topics: [ai, data]
category: Machine learning
summary: Exploring vocal-frequency data with decision trees and random forests in a machine learning coursework project.
card:
  description: "Comparing two classifiers on vocal-frequency data."
  image: ../../assets/parkinsons-tree.png
preview:
  intro: "For a coursework project, I used vocal-frequency measurements to explore how decision trees and random forests distinguish the two labelled classes in a dataset."
  heading: "Testing the models"
  body: "I examined class imbalance and outliers, split the dataset for training and evaluation, and tuned the random forest with GridSearchCV."
  caption: "Comparing the random forest predictions with the dataset labels."
tags: [Random forest, Decision trees, Data analysis]
cover:
  src: ../../assets/parkinsons-confusion-matrix.png
  alt: Confusion matrix comparing actual and predicted classes in the classification project.
  caption: A confusion matrix from the random forest classifier.
gallery:
  - src: ../../assets/parkinsons-confusion-matrix.png
    alt: Confusion matrix with actual classes on the vertical axis and predicted classes on the horizontal axis.
    caption: Comparing actual and predicted classes in the random forest results.
  - src: ../../assets/parkinsons-tree.png
    alt: Visualisation of a decision tree trained for the coursework project.
    caption: The decision tree visualisation from the project.
links:
  - label: View code on GitHub
    url: https://github.com/saikeerthan06/Parkinson-MachineLearning-Project
---

## Overview

This coursework project explored classification using a dataset of vocal-frequency measurements. The task was to develop a decision tree and an ensemble model to distinguish the dataset’s Parkinson’s and healthy classes.

## My contribution

I worked through the machine learning process, from data cleaning and exploratory analysis to model development and tuning. Exploration included looking at class imbalance and using box plots to examine outliers.

## Technical approach

- Split the data into training, validation, and test sets for the decision tree.
- Refined the decision tree through several rounds of tuning.
- Used a random forest as the ensemble model, with GridSearchCV for parameter tuning.

## What I learned

This project gave me practice in understanding a dataset before modelling and refining models through parameter tuning. It was an educational classification exercise; the work does not establish a clinically validated diagnostic tool.
