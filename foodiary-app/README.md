# 🍽️ FooDiary

<table>
  <tr>
    <th>Onboarding</th>
    <th>Home</th>
    <th>Create Meal by Audio Recording</th>
  </tr>
  <tr>
    <td align="center">
      <img src="./assets/banners/1.jpeg" alt="Onboarding" width="250" height="500" />
    </td>
    <td align="center">
      <img src="./assets/banners/2.jpeg" alt="Home" width="250" height="500" />
    </td>
    <td align="center">
      <img src="./assets/banners/3.jpeg" alt="Create Meal by Audio Recording" width="250" height="500" />
    </td>
  </tr>
</table>

## Project Overview

Foodiary is a React Native food diary app built with Expo. It uses expo-router for navigation with route groups for authentication (public/private routes), React Hook Form for form handling, Zod for validation, and NativeWind (Tailwind CSS) for styling.

## Features

- **AI-Powered Food Recognition**: Take photos of your meals to automatically identify foods and calculate nutritional values
- **Voice Input**: Use voice commands to log meals and get instant nutritional analysis
- **Daily Nutrition Tracking**: Monitor calories, proteins, carbohydrates, and fats with beautiful circular progress indicators
- **Meal History**: View and manage your meal history with detailed nutritional breakdowns
- **User Authentication**: Secure sign-up and sign-in with personalized user profiles
- **Responsive Design**: Optimized for both iOS and Android devices
- **Real-time Processing**: Live status updates for meal processing and analysis

## Key Technologies

- **Framework**: React Native with Expo (~53.0.20)
- **Navigation**: expo-router with protected routes using Stack.Protected
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Forms**: React Hook Form with Zod validation (@hookform/resolvers)
- **Fonts**: Host Grotesk font family with multiple weights
- **Icons**: Lucide React Native
- **Media**: expo-camera and expo-audio for meal capture

## Development Commands

```bash
# Start development server
npm start

# Run on specific platforms
npm run android
npm run ios  
npm run web
```

## Architecture

### Authentication Flow
- Routes are protected using expo-router's `Stack.Protected` component
- `AuthContext` provides authentication state (currently hardcoded to logged out)
- Private routes in `src/app/(private)/` require authentication
- Public routes in `src/app/(public)/` for signin/signup

### File Structure
- `src/app/` - Expo router pages with route groups
- `src/components/` - Reusable UI components
- `src/contexts/` - React contexts (AuthContext)
- `src/hooks/` - Custom hooks (useAuth)
- `src/styles/` - Global styles and color definitions
- `src/utils/` - Utility functions (cn for class merging)

### Key Components
- **SignUpSteps/**: Multi-step signup flow with form validation
- **AuthLayout**: Layout wrapper for authentication screens
- **Modal components**: AudioModal, CameraModal for media capture
- **Meal components**: MealCard, MealsList, CreateMealBottomBar

### Form Handling
Forms use React Hook Form with Zod schemas for validation. The signup flow demonstrates this pattern with `signUpSchema.ts` defining form structure.

### Styling System
- Uses NativeWind with custom Tailwind config
- Custom font families defined in tailwind.config.js
- Color system in `src/styles/colors.ts`
- Utility function `cn()` for conditional class merging

## Configuration Notes

- TypeScript with strict mode enabled
- Expo new architecture enabled
- No current test setup (no test scripts in package.json)
- No linting configuration in project root