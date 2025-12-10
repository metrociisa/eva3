import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '../hooks/useAuth';

export default function RootLayout() {
  const router = useRouter();
  const { token, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!token) {
        // redirect to login if not authenticated
        router.replace('/login' as any);
      } else {
        // if authenticated, ensure main tabs route is active
        // do not force redirect if already in correct place
        // router.replace('/(tabs)');
      }
    }
  }, [token, loading]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />

      <Stack.Screen
        name="modal"
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />

      <Stack.Screen name="+not-found" />
    </Stack>
  );
}