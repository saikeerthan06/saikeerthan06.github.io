---
title: Salary Intelligence
date: "2025-08"
order: 8
topics: [ai, data]
category: Big data & machine learning
summary: I explored salary patterns and compared regression models using Python and PySpark.
card:
  description: How much can experience alone tell us about pay?
  image: ../../assets/salary-columns.svg
preview:
  intro: Why did people with the same years of experience earn such different salaries?
  heading: Comparing three models
  body: I used PySpark to compare ridge regression, a random forest and gradient-boosted trees on the same job data.
tags: [Python, PySpark, pandas, Regression]
cover:
  src: ../../assets/salary-experience.png
  alt: Scatter plot showing a rising trend in salary with wide variation at each year of experience.
  caption: The red line shows the overall trend in pay.
gallery:
  - src: ../../assets/salary-experience.png
    alt: Salary in thousands plotted against zero to 24 years of experience, with a rising trend line.
    caption: People with the same years of experience can have very different salaries in this dataset.
  - src: ../../assets/salary-scores.svg
    alt: "Test R² for log salary was 0.7466 for ridge regression, 0.7807 for random forest and 0.8017 for gradient-boosted trees."
    caption: "The tuned PySpark pipelines compared on the same test split. An R² of 1 means a perfect fit."
links:
  - label: View project on GitHub
    url: https://github.com/saikeerthan06/BigData-Assignment
  - label: Explore the notebook
    url: https://github.com/saikeerthan06/BigData-Assignment/blob/main/232594T_Assignment.ipynb
---

## Looking beyond experience

I joined two datasets using the job ID and plotted salary against years of experience. The fitted line rose with experience, but the pay ranges overlapped considerably. I explored differences across job roles, industries and education levels before building a model.

## Running the comparison in Spark

I used PySpark to prepare a sample of roughly 50,000 rows. I applied a logarithmic transformation to salary so that a few very high values would have less influence on the fit. I then compared three pipelines using cross-validation to tune each model.

Repeated training runs put pressure on memory. I cached the encoded training data and used three folds for the tree models, which reduced the number of fits needed for each set of parameters.

## What the scores mean

Gradient-boosted trees had the highest test R² of the three pipelines at 0.8017. The random forest scored 0.7807 and ridge regression scored 0.7466. These values describe how well the pipelines explained variation in log salary.

The result I’d want next is the typical error in the original salary units for each job role. That would make it easier to see which groups the model estimates poorly, even when the overall score looks good.
