---
title: Résumé classification with BERT
date: "2025-02"
order: 6
topics: [ai]
category: Natural language processing
summary: I explored how to find similar résumés and how to fine-tune BERT to classify them into 25 categories.
card:
  description: I ranked similar résumés and trained BERT to recognise 25 job categories.
  image: ../../assets/bert-tokens.svg
preview:
  intro: Which résumés resemble mine, and what job category would BERT predict for it?
  heading: From similarity to classification
  body: I used cosine similarity to rank matches and fine-tuned BERT to predict one of 25 job categories.
tags: [Python, PyTorch, Transformers, BERT, NLP]
cover:
  src: ../../assets/bert-training.svg
  alt: In the first BERT run, validation accuracy rose from 37.31% in epoch one to 98.96% in epoch five and stayed there through epoch nine.
  caption: Validation accuracy levelled off at epoch five.
gallery:
  - src: ../../assets/bert-training.svg
    alt: Training accuracy reached 100% in epoch six while validation accuracy levelled off at 98.96% after epoch five.
    caption: Four more passes through the training data produced no further validation improvement.
  - src: ../../assets/bert-tasks.svg
    alt: Similarity ranks documents by cosine similarity while classification assigns a category using fine-tuned BERT.
    caption: The two experiments answered different questions about the same text.
links:
  - label: View project on GitHub
    url: https://github.com/saikeerthan06/BERT-NLP
---

## Finding similar résumés

I added my résumé to the coursework dataset and compared four ways to represent the text numerically. One method counted words. Another averaged pretrained GloVe word vectors. I used cosine similarity to rank the other documents against mine and examined how the matches changed with the representation.

## Teaching BERT to recognise categories

I set my own résumé aside for a separate check. I used the uncased BERT tokenizer to convert the remaining text into token IDs and attention masks, then fine-tuned a sequence classifier in PyTorch. The dataset contained 25 categories.

## When to stop training

In my first 80/20 split, validation accuracy reached 98.96% by the fifth epoch. Training accuracy continued to improve, but the validation score held steady through epoch nine. The extra training did little for that split.

The validation set contained 193 examples. Before drawing wider conclusions, I’d check for similar templates across the split and test on independently collected documents. A category label alone says little about a person’s suitability for a job.
