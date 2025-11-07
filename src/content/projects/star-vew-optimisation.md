---
title: Star View Frustum Optimisation
order: 6
publishDate: 2024-05-08 00:00:00
images:
  - src: "/assets/projects/project-5/1.webp"
    description: "Poster about the project"
  - src: "/assets/projects/project-5/2.webp"
    description: "Graph displaying different optimisation methods computational complexities"
img_alt: Poster for view frustum optimisation project using stars
description: |
  Built an Octree-based optimisation system to load 250k+ stars in real time on a low powered device, dramatically reducing processing overhead.
tags:
  - C++
  - OpenGL Mathematics (GLM)
  - Octree data structure
---

**Description:**  
This project focused on optimising the real-time rendering of over 250,000 stars from the Gaia DR2 and RAVE DR5 datasets for a low-power computer telescope overlay. To overcome hardware limitations, I implemented spatial indexing using an Octree data structure to perform efficient frustum culling, reducing unnecessary rendering calculations. The solution achieved a significant performance improvement over traditional methods by cutting processing complexity from O(n) to O(log n + k). Through multithreading, memory optimisation, and benchmarking with Google Bench, the system was refined for responsiveness and scalability, demonstrating my ability to design efficient algorithms and optimise performance for constrained embedded environments.

**Links:**

- [Adding to Github soon](https://github.com/Louis-Douglas/)
