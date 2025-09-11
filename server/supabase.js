import { createClient } from '@supabase/supabase-js';

// Replace with your actual Supabase project URL and API key
const supabaseUrl = process.env.SUPABASE_URL || "https://vebfaprnnrgjihexwfea.supabase.co"
const supabaseKey = process.env.SUPABASE_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZlYmZhcHJubnJnamloZXh3ZmVhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzQzNjgwMTUsImV4cCI6MjA0OTk0NDAxNX0.LnnDhh8P53eRed1pAAaB3xbHAkCROjAiKmZtasd03ZY"

export const supabase = createClient(supabaseUrl, supabaseKey);
