// Supabase project for the visitor photo wall ("the fridge").
// Both values are public by design: access is limited by the row-level
// security policies in supabase/fridge.sql, not by keeping the key secret.
// While either is empty, the fridge section is hidden.
export const SUPABASE_URL = "";
export const SUPABASE_ANON_KEY = "";
export const FRIDGE_BUCKET = "fridge";
