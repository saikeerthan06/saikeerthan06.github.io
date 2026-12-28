---
title: AIMestics
date: "2026-01"
order: 1
topics: [ai, software]
category: Computer vision
summary: For my final-year project at Nanyang Polytechnic, I worked on a prototype for masking facial features and comparing photographs side by side.
card:
  description: My final-year project on masking facial features and aligning before-and-after photos.
  image: ../../assets/aimestics-logo.jpg
  darkImage: ../../assets/aimestics-logo-dark.jpg
preview:
  intro: Two photos of the same person can look quite different just because the camera moved closer. My final-year project explored how to make those comparisons easier.
  heading: Matching the scale
  body: AIMestics uses facial landmarks to find the face in each photo. It scales both faces to the same height, then centres them in matching frames.
tags: [Flutter, FastAPI, MediaPipe, OpenCV, PostgreSQL]
cover:
  src: ../../assets/aimestics-merge.png
  alt: AIMestics comparison screen with two image upload areas and a Merge Images button.
  caption: The comparison tool takes a pair of photos and combines them into one image.
gallery:
  - src: ../../assets/aimestics-merge.png
    alt: AIMestics comparison screen with two image upload areas and a Merge Images button.
    caption: The comparison tool takes a pair of photos and combines them into one image.
  - src: ../../assets/aimestics-alignment.svg
    alt: Diagram showing two illustrated faces at different scales and positions, then aligned at the same height in matching frames.
    caption: How the alignment step works, illustrated with sample outlines.
  - src: ../../assets/aimestics-masking.png
    alt: The image upload screen offers mask colours and five facial regions including the eyes and eyebrows.
    caption: The user chooses which features to cover and the colour of the mask.
---

## A fairer comparison

For my final-year project at Nanyang Polytechnic, I worked on AIMestics, a prototype for preparing and organising facial photographs. One challenge was that two photos taken at different distances could make a face look larger in one frame. Resizing both photos to the same dimensions still left that difference in place.

## Aligning the photos

The Flutter interface sends the pair to a FastAPI backend. After correcting each photo’s orientation, the backend uses MediaPipe Face Mesh to locate the face. It measures both faces and uses the smaller height as the target, so neither face needs to be enlarged.

The next step crops or pads each photo around the face. Pillow then places the two frames side by side. If detection fails on either photo, the tool matches the height of the full images instead. In that case, the faces may still be at different scales.

## Masking and image history

Users can cover selected features, such as the eyes or mouth, while leaving other areas visible. The masking workflow includes a fallback that uses facial landmarks and OpenCV to place the mask. MinIO stores the images, and PostgreSQL keeps track of saved results and client tags.

Covering a few features can still leave someone recognisable. The project also includes AI-generated previews of possible appearance changes. These are illustrations, and the prototype hasn’t been validated to predict surgical outcomes.

## What I’d test next

I’d photograph the same subject at several distances and angles, then measure how closely the eye and chin positions line up across each pair. I’d also flag comparisons that used the fallback so the person reviewing them knows when to check the alignment manually.
