# Claude iOS App

A React Native iOS app built with Expo, created by Claude.

## Features

- Counter example with increment/decrement functionality
- Simple todo list with task management
- iOS-optimized UI with native styling
- Built with React Native and Expo

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo Go app on your iOS device (for testing on physical device)
- Xcode (for iOS simulator - macOS only)

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the App

#### On iOS Simulator (macOS only):
```bash
npm run ios
```

#### On Physical Device:
1. Install the Expo Go app from the App Store
2. Start the development server:
```bash
npm start
```
3. Scan the QR code with your camera app
4. Open the link in Expo Go

#### On Web (for testing):
```bash
npm run web
```

## Project Structure

```
.
├── App.js              # Main app component
├── app.json            # Expo configuration
├── assets/             # Images and fonts
├── package.json        # Dependencies
└── index.js           # Entry point
```

## iOS Configuration

The app is configured with the following iOS-specific settings:
- Bundle Identifier: `com.claude.iosapp`
- Supports iPad
- iOS version: 1.0.0

## Development

To modify the app:
1. Edit `App.js` to change the UI and functionality
2. Update `app.json` to configure app settings
3. Add assets to the `assets/` folder

## Building for Production

To build a standalone iOS app:
```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for iOS
eas build --platform ios
```

## Learn More

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Tutorial](https://reactnative.dev/docs/tutorial)

## License

Private
