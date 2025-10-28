import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://emvwjwpqlaoropvcbdxf.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVtdndqd3BxbGFvcm9wdmNiZHhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE1NjIwODksImV4cCI6MjA3NzEzODA4OX0.7gmm_1Pj3rl9z78zddnHEa2t14kkTyu6txytpXDOXbg';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
