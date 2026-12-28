---
title: SayLess AI
date: "2026-07"
order: 0
topics: [ai, software]
category: AI & mobile development
summary: I built a Flutter prototype that turns news into conversation starters and helps people prepare for meetings.
card:
  description: A mobile app that turns the day’s news into conversation starters.
  image: ../../assets/syntalk-logo.png
preview:
  intro: What do memory chips have to do with the price of a phone? I built SayLess AI to turn a headline into a question like that.
  heading: From headline to opening line
  body: My Python backend groups reports about the same event and ranks stories for the reader’s field. The Flutter app pairs each story with a short explanation and a way to bring it up.
  caption: The daily feed and an expanded story in the SynTalk AI demo.
tags: [Flutter, Python, Gemini, Supabase]
cover:
  src: ../../assets/sayless-feed.png
  alt: The SynTalk AI daily feed showing story cards with topics, headlines and source links.
  caption: The daily feed groups stories into cards you can open for a short brief.
companion:
  src: ../../assets/sayless-brief.png
  alt: An expanded story with a plain-language explanation and a suggested conversation starter.
gallery:
  - src: ../../assets/sayless-feed.png
    alt: The SynTalk AI daily feed showing story cards with topics, headlines and source links.
    caption: The daily feed pairs each headline with a link to its source.
  - src: ../../assets/sayless-brief.png
    alt: A story about memory chips with an explanation and a conversation starter.
    caption: A story brief turns a headline about chip shortages into a question about electronics prices.
  - src: ../../assets/sayless-prep.png
    alt: A sample marketing meeting with a related news article and a suggested question.
    caption: The meeting prep screen suggests a talking point for a sample calendar event.
---

## Starting a conversation

Reading a headline is easy. Finding a way to bring it up with someone can be harder. I built SayLess AI, a mobile prototype branded as SynTalk AI, to explore that gap.

In the demo, a story about demand for memory chips becomes a question about the price of everyday electronics. The reader can use that as a starting point or follow the link to the original reporting.

## My contribution

I built the Flutter interface, connected account sign-in through Supabase and wrote the Python pipeline that selects and prepares stories. One challenge was keeping several reports about the same event from filling the feed.

I used Gemini embeddings to compare headlines and descriptions, then grouped similar articles before ranking stories by freshness, coverage and relevance to the reader’s field. A second Gemini pass checks the generated brief against the source. If it flags an unsupported claim with high confidence, the pipeline tries another story.

## When to ask for context

A calendar entry like “Coffee with Alex” tells the app very little about what to discuss. I added a check on the device so the app can ask the reader for a topic before preparing a brief. The prep request sends the topic and field instead of the entire calendar entry.

## What I’d test next

I’d give readers two ways to start a conversation about the same story and ask which one they would actually use. I’d also track which lines they rewrite. Those edits could show where the wording sounds too formal or assumes too much about the person they’re meeting.
