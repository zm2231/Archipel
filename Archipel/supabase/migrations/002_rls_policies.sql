-- Row Level Security (RLS) Policies
-- Secure access to user data in Archipel

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE quests ENABLE ROW LEVEL SECURITY;
ALTER TABLE quest_completions ENABLE ROW LEVEL SECURITY;

-- Profiles policies
-- Users can read and update their own profile
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Quests policies
-- Users can only access their own quests
CREATE POLICY "Users can view own quests" ON quests
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own quests" ON quests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own quests" ON quests
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own quests" ON quests
  FOR DELETE USING (auth.uid() = user_id);

-- Quest completions policies
-- Users can only access their own quest completions
CREATE POLICY "Users can view own quest completions" ON quest_completions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own quest completions" ON quest_completions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own quest completions" ON quest_completions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own quest completions" ON quest_completions
  FOR DELETE USING (auth.uid() = user_id);

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY definer
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$;

-- Trigger to create profile on new user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update quest completion count
CREATE OR REPLACE FUNCTION update_quest_completion_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    -- Increment completion count
    UPDATE quests 
    SET completion_count = completion_count + 1,
        completed_at = NEW.completed_at,
        status = CASE 
          WHEN recurrence_type = 'none' THEN 'completed'
          ELSE status
        END
    WHERE id = NEW.quest_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    -- Decrement completion count
    UPDATE quests 
    SET completion_count = GREATEST(0, completion_count - 1),
        completed_at = CASE
          WHEN completion_count <= 1 THEN NULL
          ELSE completed_at
        END,
        status = CASE 
          WHEN completion_count <= 1 AND recurrence_type = 'none' THEN 'active'
          ELSE status
        END
    WHERE id = OLD.quest_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY definer;

-- Trigger to automatically update quest completion count
CREATE TRIGGER quest_completion_count_trigger
  AFTER INSERT OR DELETE ON quest_completions
  FOR EACH ROW EXECUTE FUNCTION update_quest_completion_count();