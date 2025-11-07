---
title: Automotive Security IoT (Server & App)
order: 4
publishDate: 2024-03-01 00:00:00
images:
  - src: "/assets/projects/project-4/1.webp"
    description: "Architecture of Client/Server/IoT Device"
  - src: "/assets/projects/project-4/2.webp"
    description: "Hardware IoT components deployed in vehicle"
  - src: "/assets/projects/project-4/3.webp"
    description: "Poster displaying information and infographics of the project"
  - src: "/assets/projects/project-4/4.webp"
    description: "NB-IoT module"
  - src: "/assets/projects/project-4/5.webp"
    description: "Flutter application displaying vehicle location with google maps SDK"
  - src: "/assets/projects/project-4/6.webp"
    description: "CAN-BUS hat for Raspberry Pi for reading OBD-II data for future development"
  - src: "/assets/projects/project-4/7.webp"
    description: "Attempted communication with CAN-BUS"
img_alt: IoT system components for the automotive security project.
description: |
  A vehicle security project using a GNSS/NB-IoT module, Arduino, a Spring Boot server, and a Flutter mobile app. MQTT for communication with the server, and a REST API serves the app.
tags:
  - IoT
  - Java
  - Spring Boot
  - Docker
  - MQTT
  - Flutter
  - MySQL
---

**Description:**  
A full-stack vehicle tracking solution utilising the UK’s brand new NB-IoT network for enhanced signal reliability and energy efficiency. Designed and built the full system, from embedded tracking hardware and server/database infrastructure to the front-end mobile application.

**Architecture:**

- **Device → Server:** MQTT for efficient messaging from Arduino + GNSS/NB-IoT module
- **Server:** Java/Spring Boot with a REST API, MySQL database, All containerised using Docker
- **App:** Flutter/Dart client using google maps SDK to view live vehicle position on an interactive map

**Future work:**  
Integrate CAN-BUS (e.g. via Raspberry Pi) to read alarm status and other telemetry.

**Links:**

- [Source on GitHub](https://github.com/Louis-Douglas/AutoSecure)
