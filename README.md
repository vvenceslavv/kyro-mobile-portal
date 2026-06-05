# Kyro Mobile Portal

A lightweight, high-performance gateway built with TypeScript and Node.js (Express) designed to provide secure remote workstation access for mobile devices. This project serves as a portal wrapper that integrates with AWS WorkSpaces streaming infrastructures utilizing high-performance protocols like AWS Kyro (Amazon WorkSpaces Secure Browser streaming engine).

## Architecture & Technical Design

The application enforces a strict separation of concerns between core infrastructure logic, API routing, and the static frontend layer:

* **Session Manager (src/core/connection.ts):** Encapsulates the communication logic with the cloud infrastructure. It maps client requests to active WorkSpace identifiers and provisions ephemeral, short-lived security tokens to prevent session hijacking.
* **API Gateway Layer (src/api/routes.ts):** Implements lightweight REST endpoints using Express. It features error boundaries to catch invalid workstation states and maps absolute filesystem execution paths natively using `process.cwd()`.
* **Mobile PWA Client (src/public/index.html):** A zero-dependency, performance-optimized single-page interface designed with vanilla JavaScript. It uses asynchronous fetch operations to update the UI dynamically based on the hardware availability status returned by the backend.

---

## Installation & Environment Setup

Follow these precise steps to set up, compile, and run the gateway locally using Windows PowerShell:

### 1. Install Dependencies
Initialize the Node modules required for compilation and running the test suite:
```powershell
npm install