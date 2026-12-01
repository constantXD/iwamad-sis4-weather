import { Platform, useColorScheme } from 'react-native';

export interface AppTheme {
  mode: 'light' | 'dark';
  colors: {
    background: string;
    surface: string;
    surfacePressed: string;
    border: string;
    text: string;
    textMuted: string;
    accent: string;
    accentText: string;
    error: string;
  };
  fontSizes: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    hero: number;
  };
  fontFamily: {
    regular: string;
    mono: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
  };
}

const metrics = {
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 22,
    xl: 30,
    hero: 64,
  },
  fontFamily: {
    regular: Platform.select({
      ios: 'Avenir Next',
      android: 'sans-serif-medium',
      default: 'system-ui, -apple-system, Segoe UI, sans-serif',
    }) as string,
    mono: Platform.select({
      ios: 'Menlo',
      android: 'monospace',
      default: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    }) as string,
  },
  spacing: {
    xs: 6,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 8,
    md: 14,
    lg: 20,
  },
};

export const lightTheme: AppTheme = {
  mode: 'light',
  colors: {
    background: '#F6F4EC',
    surface: '#FFFFFF',
    surfacePressed: '#ECE8D8',
    border: '#18181B',
    text: '#111113',
    textMuted: '#52525B',
    accent: '#FACC15',
    accentText: '#111113',
    error: '#B91C1C',
  },
  ...metrics,
};

export const darkTheme: AppTheme = {
  mode: 'dark',
  colors: {
    background: '#0D0D0F',
    surface: '#18181C',
    surfacePressed: '#25252B',
    border: '#FACC15',
    text: '#FAFAFA',
    textMuted: '#A1A1AA',
    accent: '#FACC15',
    accentText: '#0D0D0F',
    error: '#FCA5A5',
  },
  ...metrics,
};

export function useTheme(): AppTheme {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}