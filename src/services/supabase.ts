import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';


const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
// now do the same for the publishable key

if (!url /* or the key is missing */) {
  // throw an Error that names both variables and mentions .env
}

export const supabase = createClient(/* your two values */);