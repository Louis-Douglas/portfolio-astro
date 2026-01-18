---
title: Live Satellite Visualisation
order: 1
publishDate: 2022-11-01 00:00:00
images:
  - src: "/assets/projects/project-1/1.gif"
    thumbnail: "/assets/projects/project-1/1.webp"
    description: "Main satellite view interface with a satellite selected"
  - src: "/assets/projects/project-1/2.webp"
    description: "Wider view showing geostationary orbits"
  - src: "/assets/projects/project-1/3.webp"
    description: "Displaying rosetta orbit path"
  - src: "/assets/projects/project-1/4.webp"
    description: "Displaying recently launched satellites (mainly Starlink satellites)"
  - src: "/assets/projects/project-1/5.webp"
    description: "Showing a shorter orbit path"
  - src: "/assets/projects/project-1/6.gif"
    thumbnail: "/assets/projects/project-1/6.webp"
    description: "Video of the user interface and live display"
  - src: "/assets/projects/project-1/7.webp"
    description: "Displayed at Falmouth University Expo 2025"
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
Update speed of satellites are reduced on web version due to lack of multi-threading.

**Repo:**

- [GitHub Repository](https://github.com/Louis-Douglas/SatTrack)
