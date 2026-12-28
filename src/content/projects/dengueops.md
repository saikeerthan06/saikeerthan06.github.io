---
title: DengueOps Singapore
date: "2024-09"
order: 5
topics: [data]
category: Geospatial analysis
summary: Our team combined dengue cluster records, geographic coordinates and climate data to explore patterns across Singapore.
card:
  description: Mapping six years of dengue cluster records across Singapore.
  image: ../../assets/dengue-locations.svg
preview:
  intro: How could our team compare dengue clusters across thousands of Singapore addresses?
  heading: A station as a landmark
  body: We used coordinates to match each location to its nearest MRT station. This gave us a familiar reference point even when street names differed.
tags: [Python, pandas, scikit-learn, Power BI]
cover:
  src: ../../assets/dengue-grid.svg
  alt: Locations grouped into roughly one-kilometre squares, coloured by how many records fall in each square.
  caption: Each dot represents an occupied grid square. Its colour shows how many records fall there.
gallery:
  - src: ../../assets/dengue-grid.svg
    alt: Grid of Singapore locations with dots grouped into 1–9, 10–99 and 100 or more records.
    caption: A grid view of the team’s processed location data, with individual addresses omitted.
  - src: ../../assets/dengue-years.svg
    alt: Annual record counts from 2015 through 2020 were 5,476, 12,181, 907, 1,694, 18,158 and 18,560.
    caption: The number of records varied considerably from year to year.
links:
  - label: View code on GitHub
    url: https://github.com/saikeerthan06/Dengue-Analysis-SG
  - label: Explore the data preparation
    url: https://github.com/saikeerthan06/Dengue-Analysis-SG/blob/main/EGT204_T4_DengueOps_dataprep.ipynb
---

## From addresses to neighbourhoods

For this group project, we brought together 56,976 records from 2015 to 2020. A cluster can span several street addresses, so a single row doesn’t necessarily represent one person or one outbreak.

We standardised dates, grouped addresses by region and prepared climate and hospital datasets for comparison in Power BI.

## Finding the nearest station

We converted the MRT station coordinates to radians and indexed them using a BallTree. For each location, we used the haversine distance to find the nearest station in our list. This measures distance over the Earth’s surface. The closest station by that measure can still be a long walk away.

## Reading the map

For this portfolio, I grouped locations into roughly one-kilometre squares. A busy square means the dataset contains many records there. A place can appear repeatedly across dates, and neighbourhoods have different population sizes.

Before comparing neighbourhoods, I’d check for repeated cluster reports, gaps in coverage and differences in population. The station labels alone can’t tell us where someone picked up an infection.
