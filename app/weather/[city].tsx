import { useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { useTheme } from '../../src/theme';

export default function WeatherScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { add } = useRecentSearches();

  const params = useLocalSearchParams<{ city?: string | string[] }>();
  const rawParam = Array.isArray(params.city) ? params.city[0] : params.city ?? '';
  let decodedCity = rawParam;
  try {
    decodedCity = decodeURIComponent(rawParam);
  } catch {
    decodedCity = rawParam;
  }

  const { data, error, isPending, isRefetching, refetch } = useCityWeather(decodedCity);

  useEffect(() => {
    if (data) {
      add(data.city.name);
    }
  }, [data, add]);

  const headerTitle = data?.city.name || decodedCity || 'Weather';
  const isNotFound = error?.message === 'City not found';

  const goBackHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: headerTitle }} />
      <ScrollView
        style={{ flex: 1, backgroundColor: theme.colors.background }}
        contentContainerStyle={[styles.container, { padding: theme.spacing.lg }]}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => {
              void refetch();
            }}
            tintColor={theme.colors.accent}
            colors={[theme.colors.accent]}
          />
        }
      >
        {isPending ? (
          <View
            style={[
              styles.stateCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radius.md,
                padding: theme.spacing.xl,
              },
            ]}
          >
            <ActivityIndicator size="large" color={theme.colors.accent} />
            <Text
              style={[
                styles.stateTitle,
                {
                  color: theme.colors.text,
                  fontSize: theme.fontSizes.lg,
                  fontFamily: theme.fontFamily.regular,
                },
              ]}
            >
              Loading weather
            </Text>
          </View>
        ) : isNotFound ? (
          <View
            style={[
              styles.stateCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.error,
                borderRadius: theme.radius.md,
                padding: theme.spacing.xl,
              },
            ]}
          >
            <Text
              style={[
                styles.stateTitle,
                {
                  color: theme.colors.error,
                  fontSize: theme.fontSizes.lg,
                  fontFamily: theme.fontFamily.regular,
                },
              ]}
            >
              City not found
            </Text>
            <Text
              style={[
                styles.stateSub,
                {
                  color: theme.colors.textMuted,
                  fontSize: theme.fontSizes.sm,
                  fontFamily: theme.fontFamily.regular,
                },
              ]}
            >
              We could not find &quot;{decodedCity}&quot;. Check the spelling and try again.
            </Text>
            <Pressable
              onPress={goBackHome}
              style={({ pressed }) => [
                styles.actionButton,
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
                  styles.actionText,
                  {
                    color: theme.colors.accentText,
                    fontSize: theme.fontSizes.md,
                    fontFamily: theme.fontFamily.regular,
                  },
                ]}
              >
                Back to search
              </Text>
            </Pressable>
          </View>
        ) : error ? (
          <View
            style={[
              styles.stateCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.error,
                borderRadius: theme.radius.md,
                padding: theme.spacing.xl,
              },
            ]}
          >
            <Text
              style={[
                styles.stateTitle,
                {
                  color: theme.colors.error,
                  fontSize: theme.fontSizes.lg,
                  fontFamily: theme.fontFamily.regular,
                },
              ]}
            >
              Could not load the weather
            </Text>
            <Text
              style={[
                styles.stateSub,
                {
                  color: theme.colors.textMuted,
                  fontSize: theme.fontSizes.sm,
                  fontFamily: theme.fontFamily.regular,
                },
              ]}
            >
              Check your internet connection and try again.
            </Text>
            <View style={styles.rowActions}>
              <Pressable
                onPress={() => {
                  void refetch();
                }}
                style={({ pressed }) => [
                  styles.actionButton,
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
                    styles.actionText,
                    {
                      color: theme.colors.accentText,
                      fontSize: theme.fontSizes.md,
                      fontFamily: theme.fontFamily.regular,
                    },
                  ]}
                >
                  Retry
                </Text>
              </Pressable>

              <Pressable
                onPress={goBackHome}
                style={({ pressed }) => [
                  styles.actionButton,
                  {
                    backgroundColor: theme.colors.background,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radius.sm,
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.actionText,
                    {
                      color: theme.colors.text,
                      fontSize: theme.fontSizes.md,
                      fontFamily: theme.fontFamily.regular,
                    },
                  ]}
                >
                  Back
                </Text>
              </Pressable>
            </View>
          </View>
        ) : data ? (
          <View
            style={[
              styles.weatherCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radius.lg,
                padding: theme.spacing.xl,
              },
            ]}
          >
            <Text
              style={[
                styles.cityName,
                {
                  color: theme.colors.text,
                  fontSize: theme.fontSizes.xl,
                  fontFamily: theme.fontFamily.regular,
                },
              ]}
            >
              {data.city.name}
            </Text>
            {data.city.country ? (
              <Text
                style={{
                  color: theme.colors.textMuted,
                  fontSize: theme.fontSizes.md,
                  fontFamily: theme.fontFamily.regular,
                }}
              >
                {data.city.country}
              </Text>
            ) : null}

            <Text
              style={[
                styles.temperature,
                {
                  color: theme.colors.text,
                  fontSize: theme.fontSizes.hero,
                  fontFamily: theme.fontFamily.mono,
                },
              ]}
            >
              {data.current.temperature}°C
            </Text>

            <View
              style={[
                styles.conditionPill,
                {
                  backgroundColor: theme.colors.accent,
                  borderRadius: theme.radius.sm,
                },
              ]}
            >
              <Text
                style={[
                  styles.conditionText,
                  {
                    color: theme.colors.accentText,
                    fontSize: theme.fontSizes.md,
                    fontFamily: theme.fontFamily.regular,
                  },
                ]}
              >
                {describeWeather(data.current.weatherCode)}
              </Text>
            </View>

            <View
              style={[
                styles.statsBox,
                {
                  backgroundColor: theme.colors.background,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radius.md,
                  padding: theme.spacing.md,
                },
              ]}
            >
              <Text
                style={{
                  color: theme.colors.textMuted,
                  fontSize: theme.fontSizes.xs,
                  fontFamily: theme.fontFamily.mono,
                }}
              >
                HUMIDITY
              </Text>
              <Text
                style={[
                  styles.statValue,
                  {
                    color: theme.colors.text,
                    fontSize: theme.fontSizes.lg,
                    fontFamily: theme.fontFamily.mono,
                  },
                ]}
              >
                {data.current.humidity}%
              </Text>
            </View>

            <Text
              style={{
                color: theme.colors.textMuted,
                fontSize: theme.fontSizes.xs,
                fontFamily: theme.fontFamily.regular,
                marginTop: 4,
              }}
            >
              Pull down to refresh live forecast
            </Text>
          </View>
        ) : null}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
  },
  stateCard: {
    borderWidth: 2,
    alignItems: 'center',
    gap: 14,
  },
  stateTitle: {
    fontWeight: '800',
    textAlign: 'center',
  },
  stateSub: {
    textAlign: 'center',
  },
  rowActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
  },
  actionButton: {
    borderWidth: 2,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  actionText: {
    fontWeight: '800',
  },
  weatherCard: {
    borderWidth: 2,
    alignItems: 'center',
    gap: 12,
  },
  cityName: {
    fontWeight: '800',
    textAlign: 'center',
  },
  temperature: {
    fontWeight: '800',
    marginVertical: 8,
  },
  conditionPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  conditionText: {
    fontWeight: '800',
  },
  statsBox: {
    width: '100%',
    borderWidth: 1.5,
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  statValue: {
    fontWeight: '700',
  },
});