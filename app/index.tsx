import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { RecentList } from '../src/components/RecentList';
import { useRecentSearches } from '../src/storage/RecentSearchesContext';
import { useTheme } from '../src/theme';

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { recent, remove } = useRecentSearches();

  const [cityInput, setCityInput] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSearch = () => {
    const trimmed = cityInput.trim();
    if (!trimmed) {
      setValidationError('Please enter a city name before searching.');
      return;
    }
    setValidationError('');
    router.push(`/weather/${encodeURIComponent(trimmed)}`);
  };

  const handleSelectRecent = (city: string) => {
    setValidationError('');
    setCityInput(city);
    router.push(`/weather/${encodeURIComponent(city)}`);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.container, { padding: theme.spacing.lg }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.hero}>
          <Text
            style={[
              styles.badge,
              {
                backgroundColor: theme.colors.accent,
                color: theme.colors.accentText,
                fontFamily: theme.fontFamily.mono,
                fontSize: theme.fontSizes.xs,
              },
            ]}
          >
            OPEN-METEO LIVE
          </Text>
          <Text
            style={[
              styles.title,
              {
                color: theme.colors.text,
                fontSize: theme.fontSizes.xl,
                fontFamily: theme.fontFamily.regular,
              },
            ]}
          >
            Check the weather anywhere
          </Text>
          <Text
            style={{
              color: theme.colors.textMuted,
              fontSize: theme.fontSizes.sm,
              fontFamily: theme.fontFamily.regular,
            }}
          >
            Enter a city to see live temperature, humidity, and sky conditions.
          </Text>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.md,
              padding: theme.spacing.md,
            },
          ]}
        >
          <Text
            style={[
              styles.label,
              {
                color: theme.colors.text,
                fontSize: theme.fontSizes.sm,
                fontFamily: theme.fontFamily.regular,
              },
            ]}
          >
            City name
          </Text>

          <TextInput
            value={cityInput}
            onChangeText={(text) => {
              setCityInput(text);
              if (validationError) setValidationError('');
            }}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            placeholder="e.g. Almaty, Oslo, Kyoto"
            placeholderTextColor={theme.colors.textMuted}
            autoCapitalize="words"
            autoCorrect={false}
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.background,
                borderColor: validationError ? theme.colors.error : theme.colors.border,
                color: theme.colors.text,
                fontSize: theme.fontSizes.md,
                fontFamily: theme.fontFamily.regular,
                borderRadius: theme.radius.sm,
              },
            ]}
          />

          {validationError ? (
            <Text
              style={[
                styles.errorText,
                {
                  color: theme.colors.error,
                  fontSize: theme.fontSizes.sm,
                  fontFamily: theme.fontFamily.regular,
                },
              ]}
            >
              {validationError}
            </Text>
          ) : null}

          <Pressable
            onPress={handleSearch}
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor: theme.colors.accent,
                borderColor: theme.colors.border,
                borderRadius: theme.radius.sm,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                {
                  color: theme.colors.accentText,
                  fontSize: theme.fontSizes.md,
                  fontFamily: theme.fontFamily.regular,
                },
              ]}
            >
              Search
            </Text>
          </Pressable>
        </View>

        <RecentList
          items={recent}
          onSelect={handleSelectRecent}
          onRemove={remove}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flexGrow: 1,
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
    gap: 20,
  },
  hero: {
    gap: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    fontWeight: '700',
    letterSpacing: 1,
    overflow: 'hidden',
  },
  title: {
    fontWeight: '800',
  },
  card: {
    borderWidth: 2,
    gap: 12,
  },
  label: {
    fontWeight: '700',
  },
  input: {
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  errorText: {
    fontWeight: '600',
  },
  button: {
    borderWidth: 2,
    paddingVertical: 13,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: '800',
  },
});