import { createClient } from '@supabase/supabase-js';

// PODMIEŃ TE DWIE ZMIENNE SWOIMI DANYMI Z SUPABASE!
const supabaseUrl = 'https://cowebcftanxjgroblpid.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvd2ViY2Z0YW54amdyb2JscGlkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIwNjMyMTYsImV4cCI6MjA5NzYzOTIxNn0.HEIVA46XKM6UDBraOC0Oc5UJfKGk7XmCeD0oJkcuIko';

export const supabase = createClient(supabaseUrl, supabaseKey);