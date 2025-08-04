# 🍽️ Foodiary

A modern React Native mobile application for tracking meals and nutrition using AI-powered food recognition. Foodiary helps users monitor their daily caloric intake and macronutrients through an intuitive interface with camera and voice input capabilities.

## ✨ Features

- **AI-Powered Food Recognition**: Take photos of your meals to automatically identify foods and calculate nutritional values
- **Voice Input**: Use voice commands to log meals and get instant nutritional analysis
- **Daily Nutrition Tracking**: Monitor calories, proteins, carbohydrates, and fats with beautiful circular progress indicators
- **Meal History**: View and manage your meal history with detailed nutritional breakdowns
- **User Authentication**: Secure sign-up and sign-in with personalized user profiles
- **Responsive Design**: Optimized for both iOS and Android devices
- **Real-time Processing**: Live status updates for meal processing and analysis

## 🛠️ Technologies Used

### Core Framework

- **React Native** (0.79.5) - Cross-platform mobile development
- **Expo** (53.0.20) - Development platform and build tools
- **Expo Router** (5.1.4) - File-based routing system

### UI & Styling

- **NativeWind** (4.1.23) - Tailwind CSS for React Native
- **Tailwind CSS** (3.4.17) - Utility-first CSS framework
- **Lucide React Native** (0.525.0) - Beautiful icons
- **React Native Reanimated** (3.17.4) - Smooth animations

### State Management & Data

- **TanStack React Query** (5.83.0) - Server state management
- **React Hook Form** (7.61.1) - Form handling
- **Zod** (4.0.8) - Schema validation
- **AsyncStorage** (2.1.2) - Local data persistence

### Media & Hardware

- **Expo Camera** (16.1.11) - Camera functionality
- **Expo Audio** (0.4.8) - Audio recording and playback
- **Expo File System** (18.1.11) - File operations

### Development Tools

- **TypeScript** (5.8.3) - Type safety
- **Prettier** - Code formatting
- **Babel** - JavaScript compiler

## 📱 Screenshots

| ![](assets/screenshot1.png) | ![](assets/screenshot2.png) | ![](assets/screenshot3.png) | ![](assets/screenshot4.png) | ![](assets/screenshot5.png) |
| --------------------------- | --------------------------- | --------------------------- | --------------------------- | --------------------------- |

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g @expo/cli`)
- **iOS Simulator** (for iOS development) or **Android Studio** (for Android development) or **Expo Go**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/foodiary.git
   cd foodiary
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**

   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on your preferred platform**

   ```bash
   # For iOS
   npm run ios

   # For Android
   npm run android

   # For web
   npm run web
   ```

## 🔧 Development

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run on web browser

### Building for Production

```bash
# Build for iOS
expo build:ios

# Build for Android
expo build:android
```