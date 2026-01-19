---
title: Collaborative Robotics Development
order: 2
publishDate: 2025-05-16 00:00:00
images:
  - src: "/assets/projects/project-7/1.gif"
    thumbnail: "/assets/projects/project-7/1.webp"
    description: "Finished design of the robot"
  - src: "/assets/projects/project-7/2.gif"
    thumbnail: "/assets/projects/project-7/2.webp"
    description: "Gazebo simulation of controlling the robot using the react mobile app"
  - src: "/assets/projects/project-7/3.gif"
    thumbnail: "/assets/projects/project-7/3.webp"
    description: "Lifting a chair using the scissor lift mechanism"
  - src: "/assets/projects/project-7/4.gif"
    thumbnail: "/assets/projects/project-7/4.webp"
    description: "Moving a chair while lifted"
  - src: "/assets/projects/project-7/5.webp"
    description: "Development of the robot with scissor lift extended"
  - src: "/assets/projects/project-7/6.webp"
    description: "Development of the scissor lift with an e-stop button"
  - src: "/assets/projects/project-7/7.webp"
    description: "Private router with internet connection being relayed from RPI 3B+, server on the right on RPI 5 to run backend systems"
  - src: "/assets/projects/project-7/8.webp"
    description: "CAD render of base structure of the robot"
  # - src: "/assets/projects/project-7/9.gif"
  #   description: "Example of using SLAM (Simultaneous localisation and mapping) to determine the robots position in a space using the Lidar"
  - src: "/assets/projects/project-7/9.webp"
    description: "An example Lidar scan image to load into ROS to enable pre-mapped environments"
  # - src: "/assets/projects/project-7/11.gif"
  #   thumbnail: "/assets/projects/project-7/11.webp"
  #   description: "Showing the app sending furniture locations to the simulated robot, and it navigating autonomously to the pick-up/drop-off points"
description: |
  A Lidar enabled robot using the Robot Operating System (ROS) to perform automated rearrainging of furniture from an app enabled interface.
tags:
  - Python
  - ROS2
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
This app enabled the user to scan rooms using manual controls and see a live update of the lidar scan.
You could create custom furniture objects to be used within creating a room layout design, the furniture was overlaid on top of the lidar scan to enable accurate positioning.

**Server:**  
The server was mainly python programs running on a Raspberry Pi 4 Model B.
The main part of the server code was the hub communication file, this enabled both the robots and app to connect to a singular place, allowing for the easy distribution of tasks and accurate reporting of robot statuses.

**Robot:**

- The base of the robot had three wheels that were omni-directional to allow for movement in any direction.
- The base also contained the custom PCB for power management and speed controllers, a 24v LiPo Battery, a Raspberry Pi 5 for ROS/Lidar processing and an Arduino for controlling movement and lifting motors.
- The middle of the robot contained the Lidar unit, with only 3 small pillars as obstructions (used to contain wiring and provide structural support)
- The upper section had a scissor lift mechanism for lifting with a camera was placed in the middle looking up for QR code scanning.

**Other Hardware:**  
We used a dedicated Router that relayed university wifi to enable port forwarding and websocket connections while allowing active development to continue with internet connection.

**Repo:**

- [Github Link coming soon..](https://github.com/Louis-Douglas)
