---
title: Interactive Earthquake Visualisation
order: 3
publishDate: 2023-05-01 00:00:00
images:
  - /assets/projects/project-3/1.webp
  - /assets/projects/project-3/2.webp
  - /assets/projects/project-3/3.webp
  - /assets/projects/project-3/4.webp
  - /assets/projects/project-3/5.webp
img_alt: Inside the interactive globe showing earthquake points.
description: |
  An exhibit-style experience that visualises global earthquakes in the last 24 hours. A physical globe (rotary encoder + capacitive touch) controls a Unity visualisation.
tags:
  - Unity
  - Arduino
  - Hardware
  - Data Visualisation
---

**Description:**  
This interactive installation visualises global earthquake activity from the past 24 hours on a physical globe linked to a digital display. By combining hardware and software, users can rotate and interact with the globe to explore real-time seismic data.

The system integrates a 128-position rotary encoder and a 30-pin capacitive touch sensor, allowing users to align earthquake points with an on-screen reticle to view details such as location, time, and magnitude. Inside the globe, an Arduino communicates over USB via a 4-wire slip ring with a Unity-based visualisation running externally, while live data from the US Geological Survey is used for displaying these earthquake points.

**Links:**

- [Project video](https://vimeo.com/931496118?share=copy)
