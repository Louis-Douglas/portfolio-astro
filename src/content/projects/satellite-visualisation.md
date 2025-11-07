---
title: Live Satellite Visualisation
order: 1
publishDate: 2022-11-01 00:00:00
images:
  - /assets/projects/project-1/1.webp
  - /assets/projects/project-1/2.webp
  - /assets/projects/project-1/3.webp
  - /assets/projects/project-1/4.webp
  - /assets/projects/project-1/5.webp
  - /assets/projects/project-1/6.gif
  - /assets/projects/project-1/7.webp
img_alt: Satellite visualisation UI overview with orbit paths around a model earth.
description: |
  A live 3D data visualisation of satellites orbiting Earth. TLE data from CelesTrak is parsed via SGPdotNET to compute real-time positions and predicted orbits in a Unity scene.
tags:
  - C#
  - Unity
  - Data Visualisation
  - SGPdotNET
  - TLE
---

#### [Live Demo (Desktop only)](https://sattrack.louisdouglas.com/)

**How it works:**  
NORAD GP element sets (TLE) are fetched from celestrak.org and converted into coordinates/altitudes with the **SGPdotNET** C# library. Using Unity, these are visualised as satellite instances over a 3D Earth, with click-through details and orbit path prediction.

**Usage:**  
WASD or arrow keys for camera movement, click satellites for details, and use the time controls (speed up, pause, reverse) to explore trajectories.

**Repo:**

- [Source on GitHub](https://github.com/Louis-Douglas/SatTrack)
