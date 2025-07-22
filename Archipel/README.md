# Archipel - Navigate Your Life's Islands

Archipel is a mobile app designed to serve as a long-term memory aid, helping users manage and track reminders, tasks, and contextual information across various life domains. Inspired by the movie "Inside Out," the app organizes content into thematic "islands" to ensure balanced life management.

## 🏝️ Features

- **Quest Management**: Create and track recurring tasks with customizable schedules
- **Island Organization**: Organize content into themed domains (People, Events, Self)
- **Memory Tracking**: Log interactions, set reminders, and track important milestones
- **Push Notifications**: Timely alerts for quests and important events
- **ADHD-Friendly Design**: Clean, accessible interface with cognitive accessibility features

## 🛠️ Tech Stack

- **Frontend**: React Native with TypeScript
- **Backend**: Firebase (Firestore, Auth, Cloud Functions)
- **Notifications**: Firebase Cloud Messaging (FCM)
- **Platform**: iOS (initial), Android (planned)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- React Native development environment
- iOS development tools (Xcode, CocoaPods)
- Firebase project (for backend services)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/Archipel.git
cd Archipel
```

2. Install dependencies:
```bash
npm install
```

3. Install iOS dependencies:
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

4. Configure Firebase:
   - Create a Firebase project
   - Add your configuration to `firebase.config.ts`
   - Add `google-services.json` (Android) and `GoogleService-Info.plist` (iOS)

### Running the App

#### iOS
```bash
npm run ios
```

#### Android
```bash
npm run android
```

## 📱 Development

### Architecture

The app follows a modular architecture with:
- **Components**: Reusable UI components
- **Screens**: Main app screens organized by islands
- **Services**: Firebase integration and business logic
- **Utils**: Helper functions and constants

### Code Standards

- TypeScript for type safety
- ESLint + Prettier for code formatting
- WCAG 2.1 AA accessibility compliance
- Unit tests for core functionality

### Design System

**Colors:**
- Ocean Blue: #5DADE2 (backgrounds)
- Lush Green: #27AE60 (growth accents)
- Warm Yellow: #F4D03F (highlights)
- Light Gray: #F0F3F4 (neutral)
- Dark Gray: #34495E (text)

**Typography:**
- Open Sans font family
- High contrast ratios for accessibility

## 🗺️ Project Status

This project is currently in active development. See the TaskMaster configuration for detailed task tracking and progress.

**Target MVP Launch**: September/October 2025

## 📋 Development Commands

```bash
# Start Metro bundler
npm start

# Run iOS app
npm run ios

# Run Android app
npm run android

# Run tests
npm test

# Lint code
npm run lint

# Type check
npm run typecheck
```

## 🧪 Testing

- Unit tests with Jest
- Integration tests for Firebase operations
- End-to-end testing for critical user flows
- Accessibility testing

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

This is a personal project, but feedback and suggestions are welcome! Please open an issue to discuss any changes you'd like to see.

## 📞 Support

For questions or support, please open an issue on GitHub.

---

**Tagline**: "Navigate Your Life's Islands – Remember, Reflect, Thrive."