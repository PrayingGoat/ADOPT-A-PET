import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://suzdvkbrniysfvkxyyxq.supabase.co";
const supabaseKey = "sb_publishable_bN8wQhBbFZU84u4ZRGHRTA_RDPzyyRL";

export const supabase = createClient(supabaseUrl, supabaseKey);
