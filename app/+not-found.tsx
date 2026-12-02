import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          padding: theme.spacing.lg,
        },
      ]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
            padding: theme.spacing.xl,
          },
        ]}
      >
        <Text
          style={[
            styles.code,
            {
              color: theme.colors.accent,
              fontSize: theme.fontSizes.hero,
              fontFamily: theme.fontFamily.mono,
            },
          ]}
        >
          404
        </Text>
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.text,
              fontSize: theme.fontSizes.lg,
              fontFamily: theme.fontFamily.regular,
            },
          ]}
        >
          Page not found
        </Text>
        <Text
          style={{
            color: theme.colors.textMuted,
            fontSize: theme.fontSizes.sm,
            fontFamily: theme.fontFamily.regular,
            textAlign: 'center',
          }}
        >
          The page you tried to open does not exist.
        </Text>

        <Link href="/" asChild>
          <Pressable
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
              Go home
            </Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 420,
    borderWidth: 2,
    alignItems: 'center',
    gap: 12,
  },
  code: {
    fontWeight: '800',
  },
  title: {
    fontWeight: '800',
  },
  button: {
    borderWidth: 2,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 8,
  },
  buttonText: {
    fontWeight: '800',
  },
});