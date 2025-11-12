# Supabase Database Setup

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Fill in your project details and create the project

## Step 2: Create the Database Table

1. In your Supabase dashboard, go to the "Table Editor"
2. Click "New Table"
3. Name the table: `crewmates`
4. Add the following columns:

| Column Name | Type | Default Value | Nullable |
|------------|------|---------------|----------|
| id | uuid | gen_random_uuid() | No (Primary Key) |
| name | text | - | No |
| role | text | - | No |
| skill | text | - | No |
| personality | text | - | No |
| created_at | timestamptz | now() | No |

5. Click "Save" to create the table

## Step 3: Get Your API Credentials

1. In your Supabase dashboard, go to "Settings" → "API"
2. Copy your "Project URL" (this is your `VITE_SUPABASE_URL`)
3. Copy your "anon public" key (this is your `VITE_SUPABASE_ANON_KEY`)

## Step 4: Configure Environment Variables

1. Create a `.env` file in the root of your project
2. Add your credentials:

```
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

3. Make sure `.env` is in your `.gitignore` (it should be already)

## Step 5: Enable Row Level Security (Optional but Recommended)

1. Go to "Authentication" → "Policies" in your Supabase dashboard
2. For the `crewmates` table, you can set up policies to allow:
   - SELECT: Allow all users to read
   - INSERT: Allow all users to insert
   - UPDATE: Allow all users to update
   - DELETE: Allow all users to delete

Or for a simple setup, you can temporarily disable RLS for development:
- Go to "Table Editor" → Select `crewmates` table → Settings → Disable RLS (for development only)

## SQL Alternative

If you prefer SQL, you can run this in the SQL Editor:

```sql
CREATE TABLE crewmates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  skill TEXT NOT NULL,
  personality TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable Row Level Security (optional)
ALTER TABLE crewmates ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all operations (for development)
CREATE POLICY "Allow all operations" ON crewmates
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

