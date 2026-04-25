import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = 'https://kqfbpmlyqouibdqqmumm.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtxZmJwbWx5cW91aWJkcXFtdW1tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU3MTk0NzksImV4cCI6MjA4MTI5NTQ3OX0.PoTg3i5b5gtW9GtyNfXI7VhOc2C2lww8sM27FubqBjo';

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});