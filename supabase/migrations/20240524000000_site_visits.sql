-- Create a table to track website visits
CREATE TABLE IF NOT EXISTS public.site_visits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  page_path TEXT,
  session_id TEXT
);

-- Enable Row Level Security
ALTER TABLE public.site_visits ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone to insert a visit record (anonymous tracking)
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'site_visits' AND policyname = 'Allow anonymous inserts'
    ) THEN
        CREATE POLICY "Allow anonymous inserts" ON public.site_visits
          FOR INSERT WITH CHECK (true);
    END IF;
END $$;

-- Policy: Allow public read access to see the visitor count
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'site_visits' AND policyname = 'Allow public read access'
    ) THEN
        CREATE POLICY "Allow public read access" ON public.site_visits
          FOR SELECT USING (true);
    END IF;
END $$;

-- Create an index on created_at for performance
CREATE INDEX IF NOT EXISTS idx_site_visits_created_at ON public.site_visits(created_at);

-- Optional: Create a view for unique visitor count
CREATE OR REPLACE VIEW public.unique_visitor_count AS
SELECT count(DISTINCT session_id) as total_unique_visitors
FROM public.site_visits;

GRANT SELECT ON public.unique_visitor_count TO anon, authenticated;