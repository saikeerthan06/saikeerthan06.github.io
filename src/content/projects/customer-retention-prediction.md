---
title: Customer retention prediction
date: "2025-06"
order: 3
topics: [ai, data]
category: Machine learning
summary: I led a four-person team at Nanyang Polytechnic exploring how to identify repeat buyers in Olist’s e-commerce data.
card:
  description: I led a team of four studying which Olist shoppers came back for a second order.
  image: ../../assets/retention-shopping.svg
preview:
  intro: I led a team of four at Nanyang Polytechnic exploring what set repeat buyers apart from one-time shoppers on Olist.
  heading: How could 97% accuracy mislead us?
  body: Labelling everyone a one-time buyer would get about 97% right and miss every returning customer. We measured how many repeat buyers we found and how often a shopper we flagged had actually returned.
tags: [XGBoost, CatBoost, SMOTE, Kedro, Docker]
cover:
  src: ../../assets/retention-buyers.svg
  alt: Of 93,356 customers, 90,555 placed one order and 2,801 placed more than one.
  caption: Each dot represents roughly 1% of customers in our analysis.
gallery:
  - src: ../../assets/retention-buyers.svg
    alt: Of 93,356 customers, 90,555 placed one order and 2,801 placed more than one.
    caption: Only three in every hundred customers in our dataset placed a second order.
  - src: ../../assets/retention-orders.png
    alt: Bar chart showing that 2,573 customers placed two orders, 181 placed three and 47 placed four or more.
    caption: Of the 2,801 repeat buyers, 2,573 ordered exactly twice.
links:
  - label: View code on GitHub
    url: https://github.com/saikeerthan06/309-Project
  - label: Explore the data analysis
    url: https://github.com/saikeerthan06/309-Project/blob/main/eda.ipynb
---

## The second purchase

Our team at Nanyang Polytechnic explored whether Olist, a Brazilian e-commerce marketplace, could use order history to identify customers likely to buy again. We combined nine datasets covering orders, products, payments, reviews and more.

We counted distinct orders per customer because a single checkout could include several products. Of the 93,356 customers in our analysis, only 2,801 had placed more than one order.

## My contribution

I led the four-person team, managed our GitHub repository and oversaw the Docker setup. I trained the XGBoost and CatBoost classifiers and combined their predictions with my teammates’ models in a Kedro pipeline.

To give the models more examples of repeat buyers, I used SMOTE to generate similar examples in the training data. We kept the validation and test sets at their original class proportions.

## How we evaluated the model

We split the training data into five groups. Each classifier trained on four groups and made predictions for the fifth. We rotated through all five, then used those predictions to train an XGBoost model that combined the classifiers’ estimates.

For a marketing campaign, contacting too many one-time buyers could waste the budget, while a strict cutoff could miss returning customers. We chose a cutoff on the validation set using F1, which balances precision and recall.

## What I’d change

We calculated each customer’s most recent purchase across the full dataset before splitting the rows. That meant the model could use information that wouldn’t have been available at the time of a campaign.

I’d set a campaign date, build one record per customer using only earlier orders, then check who returned in the next 90 days. That would test whether the model could predict a future purchase.
