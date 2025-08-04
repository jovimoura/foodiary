# 🥗 Foodiary Monorepo

This monorepo contains the complete source code for the **Foodiary** project — a modern mobile application for tracking meals and nutrition using AI-powered image and audio recognition.

It is divided into two main packages:

- [`./foodiary-app`](./foodiary-app): The mobile frontend built with React Native and Expo
- [`./foodiary-api`](./foodiary-api): The backend API responsible for data processing and integration with AI services

---

## 📁 Repository Structure

```
/
├── foodiary-app/   # Mobile frontend (React Native with Expo)
├── foodiary-api/   # Backend API services
├── .gitignore
├── package.json
└── README.md       # This file
```

---

## 📱 Mobile App

The `foodiary-app` is a fully functional mobile app built with **React Native** and **Expo**, featuring file-based routing via `expo-router`, Tailwind-style utility classes with NativeWind, and rich features like image/audio-based meal logging.

📄 For full setup, architecture, and development instructions, refer to [`./foodiary-app/README.md`](./foodiary-app/README.md).

---

## 🧠 Backend / API

The `foodiary-api` handles backend services, including authentication, nutritional data processing, and AI-based food recognition from images and audio inputs.

📄 Detailed setup instructions, dependencies, and scripts can be found in [`./foodiary-api/README.md`](./foodiary-api/README.md).

---

## 🚀 Getting Started

To run the full project locally:

1. Make sure you have **Node.js v18+** installed
2. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/foodiary.git
   cd foodiary
   ```
3. Navigate into each project folder (`foodiary-app` and `foodiary-api`) and follow the setup instructions in their respective README files.

---

## 📦 Packages Overview

| Package          | Description                             | Path                |
|------------------|-----------------------------------------|---------------------|
| **Frontend App** | React Native mobile application         | `./foodiary-app`    |
| **Backend API**  | AI-powered backend with auth and logic  | `./foodiary-api`    |

---

## 📘 Notes

- This README provides a global overview of the monorepo.
- Each internal project contains its own README file with technical documentation, installation guides, and development instructions.

---

Built with 💚 to help you eat better.
