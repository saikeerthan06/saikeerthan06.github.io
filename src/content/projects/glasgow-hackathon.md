---
title: University of Glasgow Hackathon
date: "2024-10"
order: 2
topics: [ai, data]
category: Environmental modelling
summary: At the University of Glasgow Singapore Hackathon, I used air quality readings to estimate temperature and relative humidity.
card:
  description: Can air quality readings tell us how hot and humid it is?
  image: ../../assets/glasgow-air.svg
preview:
  intro: At the Singapore hackathon, I tested how well a neural network could estimate temperature and humidity from air quality readings and the time of day.
  heading: Did a bigger network help?
  body: The larger network scored lower on both measures. I tried a smaller one, then trained separate XGBoost models for temperature and humidity.
  caption: The original network scored highest of the three on both measures.
tags: [Python, TensorFlow, XGBoost, Regression]
cover:
  src: ../../assets/glasgow-networks.svg
  alt: "Temperature and humidity R² scores for the original network (0.822, 0.740), larger network (0.765, 0.699) and smaller network (0.819, 0.718)."
  caption: "R² scores from the hackathon notebook. A score of 1 means a perfect fit."
gallery:
  - src: ../../assets/glasgow-networks.svg
    alt: "Temperature and humidity R² scores for the original network (0.822, 0.740), larger network (0.765, 0.699) and smaller network (0.819, 0.718)."
    caption: "The original network scored highest of the three on both measures. An R² of 1 means a perfect fit."
  - src: ../../assets/glasgow-xgboost.png
    alt: "Two scatter plots of measured values in blue and XGBoost estimates in red. Predictions cluster more tightly than the measurements at the extremes."
    caption: "XGBoost estimates against recorded values. The horizontal axis shows sample order, not time."
links:
  - label: Explore the notebook on GitHub
    url: https://github.com/saikeerthan06/Glasgow-Hackathon/blob/Final-File/glasgow2%20copy.ipynb
  - label: Hackathon programme
    url: https://sites.google.com/view/uglasgow-hackathonsg-2024/schedule
---

## What can air quality tell us?

At the University of Glasgow Singapore Hackathon on 17 October 2024, I explored a question about environmental sensors. If I had readings for airborne particles and gases, how closely could I estimate the temperature and relative humidity at the same moment?

I combined particulate matter readings (PM2.5 and PM10), ozone and carbon monoxide with the hour and day of the week. I also calculated rolling averages over seven readings to give the model some context for each measurement.

## When a larger network did worse

My first neural network estimated both values at once. It scored 0.822 for temperature and 0.740 for humidity on R², a measure of how much variation the model explains. I added another hidden layer, introduced dropout and lowered the learning rate. Both scores fell, to 0.765 and 0.699.

A smaller network came close to the original. Because I changed several settings together, I couldn’t tell which change hurt performance. I’d vary one setting at a time in a follow-up experiment.

## A different approach

I trained two XGBoost models, one for each measurement. They scored 0.903 for temperature and 0.830 for humidity. I also changed the inputs for this run, so the difference can’t be attributed to the algorithm alone.

I used a random 80/20 split and reused the evaluation data during tuning. These scores describe an exploratory comparison. To see how well the models hold up over time, I’d reserve the most recent readings for a final test and keep them out of tuning.
