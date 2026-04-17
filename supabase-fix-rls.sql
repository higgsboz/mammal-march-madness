-- Fix for infinite recursion in group_members RLS policy
-- Run this in your Supabase SQL Editor if you already ran the initial schema

-- Drop the existing policy
DROP POLICY IF EXISTS "Group members are viewable by group members" ON group_members;

-- Create a simpler policy that doesn't cause recursion
CREATE POLICY "Group members are viewable by everyone"
  ON group_members FOR SELECT
  USING (true);

