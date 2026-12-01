import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme';

interface RecentListProps {
  items: string[];
  onSelect: (city: string) => void;
  onRemove: (city: string) => void;
}

export function RecentList({ items, onSelect, onRemove }: RecentListProps) {
  const theme = useTheme();

  return (
    <View style={styles.section}>
      <Text
        style={[
          styles.heading,
          {
            color: theme.colors.text,
            fontSize: theme.fontSizes.lg,
            fontFamily: theme.fontFamily.regular,
          },
        ]}
      >
        Recent searches
      </Text>

      <Text
        style={{
          color: theme.colors.textMuted,
          fontSize: theme.fontSizes.xs,
          fontFamily: theme.fontFamily.regular,
        }}
      >
        Tap a city to search again · Long-press to remove
      </Text>

      {items.length === 0 ? (
        <View
          style={[
            styles.emptyBox,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.md,
              padding: theme.spacing.md,
            },
          ]}
        >
          <Text
            style={{
              color: theme.colors.textMuted,
              fontSize: theme.fontSizes.sm,
              fontFamily: theme.fontFamily.regular,
            }}
          >
            No recent cities yet. Search for a city above to save it here.
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {items.map((city) => (
            <Pressable
              key={city}
              onPress={() => onSelect(city)}
              onLongPress={() => onRemove(city)}
              delayLongPress={450}
              style={({ pressed }) => [
                styles.row,
                {
                  backgroundColor: pressed
                    ? theme.colors.surfacePressed
                    : theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radius.sm,
                  paddingHorizontal: theme.spacing.md,
                  paddingVertical: theme.spacing.sm,
                },
              ]}
            >
              <Text
                style={[
                  styles.cityText,
                  {
                    color: theme.colors.text,
                    fontSize: theme.fontSizes.md,
                    fontFamily: theme.fontFamily.regular,
                  },
                ]}
              >
                {city}
              </Text>
              <Text
                style={{
                  color: theme.colors.textMuted,
                  fontSize: theme.fontSizes.xs,
                  fontFamily: theme.fontFamily.mono,
                }}
              >
                OPEN
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 10,
  },
  heading: {
    fontWeight: '800',
  },
  emptyBox: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
  list: {
    gap: 8,
  },
  row: {
    minHeight: 48,
    borderWidth: 1.5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cityText: {
    fontWeight: '700',
  },
});