# 🌱 CropCare-AI – Frontend

An AI-powered smart farming web application designed to help farmers monitor crop health, detect plant diseases, and access useful agricultural insights through an intuitive dashboard.

## 📌 Project Overview

CropCare-AI is a smart farming application that provides farmers with an easy-to-use platform for crop health monitoring and disease detection.

The frontend is developed using React.js, Vite, and Tailwind CSS, featuring a responsive and user-friendly interface.

## ✨ Features

- **Landing Page:** Introduction to CropCare-AI with Login and Signup interfaces.
- **Dashboard:** Overview of crop scans, healthy crops, detected diseases, and recent activity.
- **Disease Detection:** Upload crop leaf images and view disease prediction results with an illustrative heatmap.
- **Detection History:** Browse previous crop detection records, organized by crop.
- **Crop Statistics:** View crop-related statistics and insights.
- **Weather:** Access the weather information interface.
- **My Profile:** Manage personal and farm information.
- **Settings:** Customize application preferences and detection settings.
- **Logout:** Return to the landing page from the profile section.

> **Note:** The current frontend uses demo/static data for several features. Backend authentication, database operations, live weather information, and ML-based predictions are planned for integration.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend library |
| Vite | Development server and build tool |
| Tailwind CSS | Styling and responsive UI |
| JavaScript | Application logic |
| Lucide React | Icons |
| HTML5 | Application structure |
| CSS3 | Custom styling |

## 📂 Project Structure

```text
frontend/
│
├── public/
│   └── cropcare-logo.png
│
├── src/
│   ├── components/
│   │   └── Landing.jsx
│   │
│   ├── pages/
│   │   ├── DiseaseDetection.jsx
│   │   ├── History.jsx
│   │   ├── CropStatistics.jsx
│   │   ├── Weather.jsx
│   │   ├── Profile.jsx
│   │   └── Settings.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
└── README.md


## 📂 Backend Integration

React Frontend
      |
      v
Python Backend (FastAPI)
      |
      v
TensorFlow ML Model
      |
      v
Disease Prediction
      |
      v
MySQL Database