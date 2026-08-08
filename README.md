# Campus Router Health 360

A full-stack, real-time wireless network health monitoring system built for campus infrastructure operations.

## Features & Architecture

### Backend (Spring Boot 4.0 / Java 21)
- **Data Loaders**: Auto-loads dataset files (`routers.csv`, `metrics.csv`, `COMPLA_1.CSV`) from classpath at startup.
- **REST APIs**:
  - `GET /rankings` - Returns all 60 routers sorted worst-first with calculated 0-100 health scores.
  - `GET /routers/{id}` - Returns router metadata joined with 24-hour metrics array and active user complaints.
  - `POST /copilot` - Returns grounded AI root-cause analysis, telemetry evidence, and recommended fix.
  - `GET /filters?building=&firmware=` - Returns filtered router subset and available dropdown options.

### Frontend (React 18 + Tailwind CSS + GSAP + Three.js 3D + Recharts)
- **Antigravity Glassmorphism UI**: Bright, realistic, modern dashboard with soft glowing drop shadows and floating card animations.
- **GSAP Animations**: Staggered fade-and-slide-up entrance on load, floating summary card y-axis hovering effect.
- **3D Rotating Status Model**: React Three Fiber 3D rotating router model emitting continuous pulsing red signal waves for faulty routers.
- **Data Visualization**: Recharts responsive area/line charts for 24-hour speed, latency, and disconnect drops.
- **AI Copilot Panel**: Interactive chat interface formatting diagnostics into Cause, Telemetry Evidence, and Recommended Fix.

## Quick Start Instructions

### 1. Run Backend Server
```bash
cd backend
./mvnw spring-boot:run
```
Backend API will start on `http://localhost:8080`.

### 2. Run Frontend Dashboard
```bash
cd frontend
npm install
npm run dev
```
Frontend will open on `http://localhost:3000`.

## Testing
Run backend unit tests:
```bash
cd backend
./mvnw test
```
