---
title: Automotive Security IoT (Server & App)
order: 2
publishDate: 2024-03-01 00:00:00
images:
  - /assets/projects/project-4/1.webp
  - /assets/projects/project-4/2.webp
  - /assets/projects/project-4/3.webp
  - /assets/projects/project-4/4.webp
  - /assets/projects/project-4/5.webp
  - /assets/projects/project-4/6.webp
  - /assets/projects/project-4/7.webp
img_alt: IoT system components for the automotive security project.
description: |
  A vehicle security platform using a GNSS/NB-IoT module, Arduino, a Spring Boot server, and a Flutter mobile app. MQTT links devices to the server; a REST API serves the app.
tags:
  - IoT
  - Java
  - Spring Boot
  - Docker
  - MQTT
  - Flutter
  - MySQL
---

**Architecture:**

- **Device → Server:** MQTT for efficient messaging from Arduino + GNSS/NB-IoT module
- **Server:** Java/Spring Boot with a REST API, MySQL database, **Docker**-containerised
- **App:** Flutter/Dart client to view live vehicle position on an interactive map

**Future work:** integrate CAN-BUS (e.g. via Raspberry Pi) to read alarm status and other telemetry.

**Links:**

- [Source on GitHub](https://github.com/Louis-Douglas/AutoSecure)
