# Claude Code Instructions for Archipel Project

## Project Overview
Archipel is a mobile app designed as a long-term memory aid, helping users manage reminders, tasks, and contextual information across life domains using thematic "islands" inspired by Inside Out.

## Tech Stack
- **Frontend**: React Native with TypeScript
- **Backend/Database**: Supabase (PostgreSQL, Auth, Row Level Security)
- **Notifications**: Firebase Cloud Messaging (FCM) - Future implementation
- **Platform**: iOS (initial), Android (future)
- **Version Control**: GitHub

## Supabase Configuration

### Database URL
- Project URL: https://qghtltrivdgetdrugkbg.supabase.co
- Environment variable: `REACT_NATIVE_SUPABASE_ANON_KEY` (set in .env file)

### Database Schema
- `profiles` - User profile data (extends auth.users)
- `quests` - Quest/task data with recurrence settings  
- `quest_completions` - Completion tracking with mood and time data

### Authentication
- Email/password authentication via Supabase Auth
- Automatic profile creation on user signup
- Row Level Security (RLS) policies protect user data

## TaskMaster Integration

This project uses TaskMaster for task management and tracking. TaskMaster is configured to work with Claude Code.

### Key TaskMaster Commands
```bash
# View all tasks
task-master list
tm list

# Get next recommended task
task-master next
tm next

# View specific task details
task-master show <task-id>
tm show ARCH-001

# Start working on a task
task-master set-status --id=<task-id> --status=in-progress
tm set-status --id=ARCH-001 --status=in-progress

# Mark task as complete
task-master set-status --id=<task-id> --status=done
tm set-status --id=ARCH-001 --status=done

# Expand task into subtasks
task-master expand --id=<task-id>
tm expand --id=ARCH-001

# Add dependencies
task-master add-dependency <task-id> <dependency-id>

# View task complexity analysis
task-master analyze-complexity
```

### TaskMaster Workflow
1. **Before starting work**: Check `tm next` for recommended task
2. **When starting a task**: Mark as in-progress with `tm set-status --id=<id> --status=in-progress`
3. **During development**: Use `tm show <id>` to review task details and subtasks
4. **When completing**: Mark as done with `tm set-status --id=<id> --status=done`
5. **For complex tasks**: Use `tm expand --id=<id>` to break into smaller subtasks

### Current Task Status
- **Total Tasks**: 16 main tasks, 59 subtasks  
- **Estimated Hours**: 172 hours
- **Completed**: ARCH-001 (Setup), ARCH-002 (Design System), ARCH-003 (Authentication), ARCH-005 (Navigation), ARCH-006 (Quest Management)
- **Current State**: Full auth system with Supabase, quest management with recurrence, island navigation

## Development Guidelines

### Code Standards
- Use TypeScript for type safety
- Follow React Native best practices
- Implement ADHD-friendly design patterns
- Ensure WCAG 2.1 AA accessibility compliance
- Write unit tests for core functionality

### Supabase Setup
- Database migrations located in `/supabase/migrations/`
- Row Level Security (RLS) policies configured for data protection
- Email/password authentication with automatic profile creation
- PostgreSQL database with proper indexes and constraints

### Development Commands
```bash
# Start Metro bundler
npm start

# Run iOS app
npm run ios

# Run Android app  
npm run android

# Run tests
npm test

# Run linting
npm run lint

# Run type checking
npx tsc --noEmit

# Clean and rebuild (if needed)
npx react-native clean
```

### Build Commands
```bash
# iOS development build
npx react-native run-ios

# Android development build
npx react-native run-android

# Production build
npx react-native build
```

## Design System

### Colors
- Ocean Blue: #5DADE2 (backgrounds)
- Lush Green: #27AE60 (growth accents)
- Warm Yellow: #F4D03F (highlights)
- Light Gray: #F0F3F4 (neutral)
- Dark Gray: #34495E (text)

### Typography
- Font Family: Open Sans (sans-serif)
- Ensure 4.5:1 contrast ratio for accessibility

### Accessibility
- Support screen readers
- Provide high contrast alternatives
- Allow customizable text sizes
- Make animations toggleable

## Key Features Priority

### Must Have (MVP)
1. Quest creation and management with recurrence
2. Domain-based organization (Islands)
3. Reminder tracking
4. Push notifications

### Should Have (Post-MVP)
1. Calendar integration
2. Contextual logging and notes

### Could Have (Future)
1. Contacts integration
2. Gamification elements
3. Countdown timers

## Notes
- Always run TaskMaster commands to track progress
- Focus on ADHD-friendly UX patterns
- Prioritize core functionality for September/October 2025 launch
- Use Claude for code assistance and rapid prototyping