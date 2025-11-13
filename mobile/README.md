# Nomad Tax Helper Mobile App (React Native + Expo)

Mobile application for iOS and Android built with React Native and Expo.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Expo Go app on your phone (for testing)
- For production builds: Expo account

### Installation
```bash
cd mobile
npm install
```

### Development

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on Web
npm run web
```

### Scan QR Code
After running `npm start`, scan the QR code with:
- **iOS**: Camera app
- **Android**: Expo Go app

## 📱 Features (Planned)

- Tax residency calculator
- Multi-country tax comparison
- Year planner with calendar integration
- Offline data storage
- Push notifications for tax deadlines
- 10 languages support

## 🌐 Supported Languages

- English 🇬🇧
- Russian 🇷🇺
- Spanish 🇪🇸
- Portuguese 🇵🇹
- German 🇩🇪
- French 🇫🇷
- Italian 🇮🇹
- Chinese 🇨🇳
- Japanese 🇯🇵
- Korean 🇰🇷

## 📦 Build for Production

```bash
# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Build for both
eas build --platform all
```

## 🔧 Tech Stack

- React Native
- Expo SDK
- TypeScript
- React Navigation
- AsyncStorage
- i18next for localization

## 📝 Note

This is a React Native implementation of the web application. For the full-featured web version with PWA support, see the main README.
