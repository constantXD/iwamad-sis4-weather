import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';
import { useTheme } from '../src/theme';

const queryClient = new QueryClient();

function AppStack() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.surface },
          headerTintColor: theme.colors.text,
          headerTitleStyle: {
            fontFamily: theme.fontFamily.regular,
            fontWeight: '700',
            fontSize: theme.fontSizes.md,
          },
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Weather Forecast' }} />
        <Stack.Screen name="weather/[city]" options={{ title: 'Weather' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not Found' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <AppStack />
      </RecentSearchesProvider>
    </QueryClientProvider>
  );
}