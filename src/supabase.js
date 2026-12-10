import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ppvlhhzckctklaylgspa.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwdmxoaHpja2N0a2xheWxnc3BhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4NzgxNDUsImV4cCI6MjExMjQ1NDE0NX0.ywrflrIkH7E7raqlsxqNbCzGXs3hVvhZgBtPxmvsM6s";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
