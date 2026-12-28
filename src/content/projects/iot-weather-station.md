---
title: IoT Weather Station
date: "2026-02"
order: 13
topics: [hardware, software, data]
category: Internet of Things
summary: I built a weather station at Nanyang Polytechnic and a dashboard for exploring its readings and forecasts.
card:
  description: "A weather station at Nanyang Polytechnic that tracks local conditions and forecasts temperature, humidity, and pressure."
  image: ../../assets/weather-temperature.png
preview:
  intro: "I built a station at Nanyang Polytechnic to measure temperature, humidity, and pressure, then trained models to forecast what it would read next."
  heading: "A day at the station"
  body: "On 31 January the station recorded 288 sets of readings. Explore how temperature and humidity moved together, or switch to pressure to see its slower rise and fall."
  caption: "The temperature trace in my React dashboard."
tags: [Arduino, Sense HAT, React, PostgreSQL, XGBoost]
walkthrough:
  src: weather-station/walkthrough.mp4
  poster: weather-station/walkthrough.webp
  caption: "See the sensors inside the station, follow the data collection code, and watch the dashboard display readings and forecasts. 6 minutes."
cover:
  src: ../../assets/weather-temperature.png
  alt: The dashboard’s expanded temperature view with its historical line chart and summary statistics.
  caption: The dashboard’s temperature view with readings from 31 January 2026.
gallery:
  - src: ../../assets/weather-history.png
    alt: Three historical trend cards for temperature, humidity, and pressure in the station dashboard.
    caption: I loaded the 31 January readings into the dashboard’s historical overview.
  - src: ../../assets/weather-temperature.png
    alt: An expanded temperature chart with the recorded trend and its minimum and maximum values.
    caption: Opening a metric reveals its history in more detail.
links:
  - label: View code on GitHub
    url: https://github.com/saikeerthan06/IoT_Weather_Station
---

## From sensor to screen

I built the station hardware, data collector, backend, dashboard, and forecasting models for this project at Nanyang Polytechnic in Ang Mo Kio. A reading starts at the station. The Arduino sends temperature and humidity over a serial connection, and the Python collector reads barometric pressure from the Sense HAT.

My Node.js API reads the time-stamped observations from PostgreSQL. The React dashboard puts them alongside rainfall, wind speed, and wind direction from data.gov.sg. Opening a historical metric lets me inspect individual readings and see when conditions changed.

## Forecasting the next reading

I trained three XGBoost models, one each for temperature, humidity, and pressure. The forecast script builds features from recent hourly readings, including lagged values and rolling statistics, and predicts all three values for the next hour. For a longer forecast, it adds those predictions to the history before calculating the following hour. Each step therefore depends on the predictions that came before it.
