---
title: MunKart
date: "2024-02"
order: 7
topics: [hardware]
category: Embedded systems
summary: I built an RFID shopping cart prototype on an M5Stack that tracks purchases and remaining stock with three physical buttons.
card:
  description: A shopping cart that reads RFID tags and keeps track of stock.
  image: ../../assets/munkart-device.svg
preview:
  intro: I turned an M5Stack and an RFID reader into a miniature checkout system. Each scan updates both the shopper’s cart and the stock left on the shelf.
  heading: Three buttons, two users
  body: Shoppers can check quantities, view their total and check out. Staff can switch to an inventory view and restock an item when it runs out.
tags: [M5Stack, RFID, UIFlow, Blockly]
cover:
  src: ../../assets/munkart-device.svg
  alt: Illustration of an M5Stack displaying MunKart’s three products, a scan confirmation and three button labels.
  caption: A reconstruction of the MunKart interface using the labels and prices in my M5Stack file.
gallery:
  - src: ../../assets/munkart-device.svg
    alt: An illustrated RFID tag beside the MunKart display showing an NYP item added to the cart.
    caption: The screen layout comes from the M5Stack design file. The device and tag are illustrated.
  - src: ../../assets/munkart-buttons.svg
    alt: A restocks items, B opens the employee stock view and C controls the customer’s cart and checkout.
    caption: Single, double and long presses let three buttons handle several actions.
links:
  - label: View project on GitHub
    url: https://github.com/saikeerthan06/M5stack-Project
  - label: View M5Stack project file
    url: https://github.com/saikeerthan06/M5stack-Project/blob/main/SaiV3.2.m5f
---

## From a scan to a running total

I registered three RFID tags as products with different prices. When a shopper scans one, the device looks up the item, confirms the scan and updates its quantity and the running total. It also reduces the available stock.

## Sharing one small screen

I used button B for the employee stock view. Button A restocks a different item depending on whether the user presses it once, twice or holds it down. A red alert shows when stock runs out, and further scans of that item stop increasing the cart quantity.

A shopper can double-press C to open the cart or hold it to check out. Checkout clears the cart for the next person while preserving the inventory count.

## What I’d change

In this version, a shopper has to reopen the cart view to see the latest changes. I’d refresh the figures after each scan and show the available button actions on each screen. A shopper shouldn’t have to memorise a long press to finish shopping.
