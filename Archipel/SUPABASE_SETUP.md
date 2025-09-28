# Supabase Setup Guide

This guide helps you set up the Supabase database for the Archipel app.

## Prerequisites
- Supabase account (free tier is sufficient for development)
- Access to the Archipel Supabase project: https://qghtltrivdgetdrugkbg.supabase.co

## Database Setup

### 1. Apply Database Migrations

Navigate to the Supabase dashboard and run the following SQL migrations in order:

**Step 1: Run the initial schema migration**
```sql
-- Copy and paste the contents of: /supabase/migrations/001_initial_schema.sql
```

**Step 2: Run the RLS policies migration**
```sql
-- Copy and paste the contents of: /supabase/migrations/002_rls_policies.sql
```

### 2. Environment Configuration

1. Copy `.env.example` to `.env`
2. Get your anon key from: https://supabase.com/dashboard/project/qghtltrivdgetdrugkbg/settings/api
3. Set the `REACT_NATIVE_SUPABASE_ANON_KEY` in your `.env` file

### 3. Test Authentication

The app includes:
- User registration with email verification
- Email/password login
- Password reset functionality
- Automatic profile creation
- Row Level Security (RLS) for data protection

### 4. Database Schema Overview

#### Tables:
- **profiles**: User profile data (extends auth.users)
  - Links to Supabase Auth users
  - Stores display name, avatar, onboarding status
  
- **quests**: Quest/task data with full recurrence support
  - Supports daily, weekly, monthly, yearly recurrence
  - Island domain categorization (home, people, events, self)
  - Priority levels and completion tracking
  
- **quest_completions**: Historical completion data
  - Tracks mood, time spent, notes for each completion
  - Used for analytics and streak calculations

#### Security:
- All tables use Row Level Security (RLS)
- Users can only access their own data
- Automatic profile creation on signup
- Secure authentication state management

## Development Usage

The app automatically handles:
- Authentication state management
- Database operations through service layer
- Type-safe database interactions
- Offline token persistence

## Next Steps

After setup:
1. Run the app with `npm start`
2. Test user registration and login
3. Create test quests to verify database operations
4. Check that RLS policies are working correctly