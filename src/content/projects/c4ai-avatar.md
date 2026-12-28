---
title: C4AI Avatar
date: "2026-01"
order: 4
topics: [ai, software]
category: Conversational AI
summary: I built a kiosk that answers questions about Nanyang Polytechnic’s Diploma in AI & Data Engineering in text and speech.
card:
  description: A virtual guide that answers course questions by voice or text.
  image: ../../assets/c4ai-voice.svg
preview:
  intro: I built a virtual guide for students exploring Nanyang Polytechnic’s Diploma in AI & Data Engineering.
  heading: What should the avatar say?
  body: A visitor can skim a long answer on screen, but listening to it takes time. The kiosk keeps the full answer visible and prepares a shorter version for the avatar to say aloud.
tags: [React, TypeScript, Node.js, RAGFlow, HeyGen]
cover:
  src: ../../assets/c4ai-chat.png
  alt: A student asks about first-year classes using the kiosk’s chat panel, with voice controls below.
  caption: The kiosk interface with a sample exchange based on the course notes.
gallery:
  - src: ../../assets/c4ai-chat.png
    alt: A sample exchange about first-year classes with text input and microphone controls.
    caption: I used a sample response to demonstrate the chat panel offline.
  - src: ../../assets/c4ai-routing.svg
    alt: RAGFlow supplies a full written answer for the screen and a shorter spoken answer or complete module list for the voice channel.
    caption: The screen and the voice can present the same information at different lengths.
---

## A course guide you can talk to

I built C4AI Avatar around questions a prospective student might ask at a kiosk. Someone curious about the course can start with a suggested question, type their own or speak into the microphone.

## From course notes to a reply

I connected a React interface to an Express server that passes the question and conversation history to RAGFlow. It retrieves relevant course material to help generate a response. The server streams the text back, so the visitor can start reading as the answer arrives.

## Deciding what to say aloud

I used GPT-4o to prepare shorter spoken answers for the HeyGen avatar. One exception mattered to me. If someone asks which modules they’ll take in a particular year, shortening the list could leave out the very subject they’re looking for. The kiosk handles those questions separately so it can read the full list.

Visitors can stop the voice without clearing the chat. If the avatar isn’t connected, the browser can read the answer aloud when the fallback is enabled.

## What I’d test next

I’d compare the spoken and written answers against the course notes, especially for questions involving numbers or prerequisites. A fluent summary can still leave out an important condition.
