---
title: Collaborative Robotics Development
order: 2
publishDate: 2025-05-16 00:00:00
images:
  - /assets/projects/project-1/1.webp
  - /assets/projects/project-1/2.webp
  - /assets/projects/project-1/3.webp
  - /assets/projects/project-1/4.webp
  - /assets/projects/project-1/5.webp
  - /assets/projects/project-1/6.gif
  - /assets/projects/project-1/7.webp
img_alt: Robot images
description: |
  A Lidar enabled robot using the Robot Operating System (ROS) to perform automated rearrainging of furniture from an app enabled interface.
tags:
  - Python
  - ROS
  - Arduino
  - React Native
---

**Description:**  
This was a final year university project in collaboration with seven other university students (five Robotics, two Computer Science).
The goal of this project was to develop a robot (or multiple robots) that could move chairs around conference halls based on layouts that were pre-programmed in a mobile app.
The workflow of each robot was to navigate to a chair position, scan a QR code stuck to the bottom of the chair, pick up this chair, move to the nearest suitable chair position, place the chair down, and look for the next chair to move or return to its hub if nothing needs moving.

#### Design:

**App:**  
Built with the React Native framework Expo.

**Server:**  
Python Code running on a Raspberry Pi 4 Model B.

**Robot:**

- The base of the robot had three wheels that were omni-directional to allow for movement in any direction.
- The base also contained the custom PCB for power management and speed controllers, a 24v LiPo Battery, a Raspberry Pi 5 for ROS/Lidar processing and an Arduino for controlling movement and lifting motors.
- The middle of the robot contained the Lidar unit, with only 3 small pillars as obstructions (used to contain wiring and provide structural support)
- The upper section had a scissor lift mechanism for lifting with a camera was placed in the middle looking up for QR code scanning.

**Other Hardware:**  
We used a dedicated Router that relayed university wifi to enable port forwarding and websocket connections while allowing active development to continue with internet connection.

**Repo:**

- [Github Link coming soon..](https://github.com/Louis-Douglas)
