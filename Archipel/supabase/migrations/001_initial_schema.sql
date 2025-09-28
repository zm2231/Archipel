-- Archipel Database Schema
-- Initial migration for user profiles, quests, and quest completions

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types/enums
CREATE TYPE island_domain AS ENUM ('home', 'people', 'events', 'self');
CREATE TYPE quest_status AS ENUM ('active', 'completed', 'paused', 'archived');
CREATE TYPE quest_priority AS ENUM ('low', 'medium', 'high');
CREATE TYPE recurrence_type AS ENUM ('none', 'daily', 'weekly', 'monthly', 'yearly');
CREATE TYPE completion_mood AS ENUM ('great', 'good', 'okay', 'difficult');

-- User profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Quests table
CREATE TABLE quests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL CHECK (LENGTH(title) > 0),
  description TEXT,
  island_domain island_domain NOT NULL,
  status quest_status DEFAULT 'active',
  priority quest_priority DEFAULT 'medium',
  due_date TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  estimated_minutes INTEGER CHECK (estimated_minutes > 0),
  completion_count INTEGER DEFAULT 0 CHECK (completion_count >= 0),
  total_occurrences INTEGER CHECK (total_occurrences > 0),
  tags TEXT[] DEFAULT '{}',
  notes TEXT,
  
  -- Recurrence configuration
  recurrence_type recurrence_type DEFAULT 'none',
  recurrence_interval INTEGER DEFAULT 1 CHECK (recurrence_interval > 0),
  recurrence_days_of_week INTEGER[] CHECK (
    recurrence_days_of_week IS NULL OR 
    (array_length(recurrence_days_of_week, 1) > 0 AND 
     NOT EXISTS (SELECT 1 FROM unnest(recurrence_days_of_week) AS day WHERE day < 0 OR day > 6))
  ),
  recurrence_day_of_month INTEGER CHECK (recurrence_day_of_month BETWEEN 1 AND 31),
  recurrence_end_date TIMESTAMPTZ,
  recurrence_max_occurrences INTEGER CHECK (recurrence_max_occurrences > 0),
  
  -- Recurring quest relationships
  parent_quest_id UUID REFERENCES quests(id) ON DELETE CASCADE,
  is_recurring_instance BOOLEAN DEFAULT FALSE,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Constraints
  CONSTRAINT valid_recurrence_weekly CHECK (
    recurrence_type != 'weekly' OR recurrence_days_of_week IS NOT NULL
  ),
  CONSTRAINT valid_recurrence_monthly CHECK (
    recurrence_type != 'monthly' OR recurrence_day_of_month IS NOT NULL
  ),
  CONSTRAINT valid_completion CHECK (
    (status = 'completed' AND completed_at IS NOT NULL) OR 
    (status != 'completed' AND completed_at IS NULL)
  )
);

-- Quest completions table (for tracking completion history)
CREATE TABLE quest_completions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  quest_id UUID REFERENCES quests(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  notes TEXT,
  mood completion_mood,
  time_spent_minutes INTEGER CHECK (time_spent_minutes > 0),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_quests_user_id ON quests(user_id);
CREATE INDEX idx_quests_status ON quests(status);
CREATE INDEX idx_quests_island_domain ON quests(island_domain);
CREATE INDEX idx_quests_due_date ON quests(due_date);
CREATE INDEX idx_quests_parent_quest_id ON quests(parent_quest_id);
CREATE INDEX idx_quest_completions_quest_id ON quest_completions(quest_id);
CREATE INDEX idx_quest_completions_user_id ON quest_completions(user_id);
CREATE INDEX idx_quest_completions_completed_at ON quest_completions(completed_at);

-- Updated at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  
CREATE TRIGGER update_quests_updated_at BEFORE UPDATE ON quests
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();