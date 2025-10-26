---
title: Interactive Earthquake Visualisation
order: 4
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
  - Data Viz
---

Users align earthquake points with a reticle to view location, time, and magnitude. Hardware includes a 128-position rotary encoder and a 30-pin capacitive touch board. A 4-wire slip ring connects Arduino (inside the globe) to a computer running Unity (outside).

Data is imported from the USGS feed; Arduino sketches read inputs and the Unity app renders a smooth, interactive globe.

**Links:**

- [Project video](https://vimeo.com/931496118?share=copy)
