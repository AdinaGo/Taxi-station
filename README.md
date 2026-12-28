# 🚖 Taxi Station Management System

A full-stack web application for managing a taxi station — built with Spring Boot and React.

## Overview

The station manager can search for available drivers by pickup location, assign rides, track daily trips, and manage the driver roster — all from a clean, RTL Hebrew interface.

## Features

- 🔍 **Smart driver search** — find available drivers near a pickup city, sorted by distance
- 📋 **Two result groups** — nearby drivers (within 20 km) and additional drivers (beyond 20 km)
- 🚗 **Ride assignment** — assign trips to drivers with one click; driver status and location update automatically
- ✓ **Trip completion** — mark trips as completed; driver returns to available with updated location
- 👤 **Driver management** — add or remove drivers via a floating action menu
- 📊 **Daily summary** — total drivers, available/busy count, trips and income for the day
- 🔎 **Driver search** — find any driver by name, last name, phone, or ID

## Tech Stack

**Backend**
- Java 17
- Spring Boot 4
- In-memory repositories (no database required)
- Haversine formula for geographic distance calculation

**Frontend**
- React 19
- Vite
- Axios
- RTL Hebrew UI

## Getting Started

**Backend:**
```bash
cd search_driver
./mvnw spring-boot:run
