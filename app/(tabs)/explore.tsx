import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';

export default function ProgressScreen() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          הַהִתְקַדְּמוּת שֶׁלִּי
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          כָּאן יוֹפִיעוּ הַכּוֹכָבִים שֶׁאָסַפְתְּ בַּקְּרִיאָה
        </ThemedText>
      </View>
      <View style={styles.placeholder}>
        <ThemedText style={styles.emoji}>⭐</ThemedText>
        <ThemedText style={styles.placeholderText}>
          מְעַט מְעַט נוֹסִיף כּוֹכָבִים וּמַדְבִּיקוֹת – הִמְשִׁיכִי לִקְרֹא!
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontFamily: Fonts.hebrewBold,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: Fonts.hebrew,
    fontSize: 18,
    textAlign: 'center',
    opacity: 0.9,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  emoji: {
    fontSize: 64,
  },
  placeholderText: {
    fontFamily: Fonts.hebrew,
    fontSize: 20,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});
