---
title: SafePlant+ & Flora
date: "2025-02"
order: 10
topics: [ai, software]
category: Computer vision
summary: I worked on Flora’s preliminary model and the PyQt6 application that brings it to life.
card:
  description: "A desktop app that reads disease patterns in leaves."
  image: ../../assets/safeplant-logos.png
preview:
  intro: "I developed the preliminary Flora model for classifying plant disease and the PyQt6 desktop application that displays its predictions."
  heading: "From leaf to prediction"
  body: "Flora uses MobileNetV3 Small to classify a leaf image. The app lets a user review the predicted class, revisit scans, and request more information about the disease."
  caption: "The leaf image and model prediction in SafePlant+."
tags: [MobileNetV3, PyQt6, Computer vision]
cover:
  src: ../../assets/safeplant-results.jpg
  alt: SafePlant+ desktop window showing a leaf image and its classification result.
  caption: A look inside the desktop application.
companion:
  src: ../../assets/safeplant-logos.png
  alt: Flora and SafePlant+ project logos.
gallery:
  - src: ../../assets/safeplant-results.jpg
    alt: SafePlant+ result window with a leaf image, predicted class, and Ask GPT button.
    caption: The results view brings the image and prediction together.
  - src: ../../assets/safeplant-history.jpg
    alt: SafePlant+ history screen listing previously classified leaf images.
    caption: Previous scans can be revisited in the application.
  - src: ../../assets/safeplant-logos.png
    alt: Flora and SafePlant+ project logos.
    caption: Flora is the model; SafePlant+ is the desktop application.
links:
  - label: View code on GitHub
    url: https://github.com/saikeerthan06/ComputerVision-Plant-Disease-Detector
presentation: projects/safeplant-flora/presentation/
---

## Overview

Flora is a plant disease classifier built on MobileNetV3 Small. SafePlant+ brings the model into a PyQt6 desktop application, with a ChatGPT integration for additional information about a predicted disease.

The project was initially aimed at lab scientists, with a longer-term interest in making it useful to farmers and home gardeners.

## My contribution

- Developed the preliminary Flora model using MobileNetV3 Small.
- Developed the PyQt6 desktop application.

## How it works

1. Choose a leaf image in the application.
2. Run classification with Flora.
3. Review the predicted class and revisit previous scans.
4. Use the Ask GPT option to request more information about the disease.

## Next steps

The next ideas outlined for the project were a mobile application and support for more plant classes. Both would help extend the project beyond its original desktop setting.
