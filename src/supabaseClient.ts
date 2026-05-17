import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ehvhbecbmeizuwravzpw.supabase.co/rest/v1/";

const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVodmhiZWNibWVpenV3cmF2enB3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5NTg1ODgsImV4cCI6MjA5NDUzNDU4OH0.-XbMbwYhwmXc4dpdQL_hgZDNDqB9sbxA-E4GwEO7TGg";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);