import { Link } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          בְּרוּכָה הַבָּאָה!
        </ThemedText>
        <ThemedText style={styles.subtitle}>בּוֹחֲרִים מָה לַעֲשׂוֹת הַיּוֹם?</ThemedText>
      </View>

      <View style={styles.menu}>
        <Link href="/(tabs)/sentences" asChild>
          <TouchableOpacity style={styles.cardPrimaryFull} activeOpacity={0.8}>
          <ThemedText style={styles.cardEmoji}>📖</ThemedText>
          <ThemedText style={styles.cardTitleWhite}>
            קְרִיאַת מִשְׁפָּטִים
          </ThemedText>
          <ThemedText style={styles.cardDescWhite}>
            תַּרְגּוּל קְרִיאָה בְּמִשְׁפָּטִים – עִם נִקּוּד אוֹ בְּלִי
          </ThemedText>
          </TouchableOpacity>
        </Link>

        <Link href="/(tabs)/explore" asChild>
          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
          <ThemedText style={styles.cardEmoji}>⭐</ThemedText>
          <ThemedText style={styles.cardTitleBold}>
            הַהִתְקַדְּמוּת שֶׁלִּי
          </ThemedText>
          <ThemedText style={styles.cardDesc}>
            כּוֹכָבִים וּמַה שֶׁהִשְׂגַּעְנוּ
          </ThemedText>
          </TouchableOpacity>
        </Link>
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
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: Fonts.hebrew,
    fontSize: 18,
    textAlign: 'center',
    opacity: 0.9,
  },
  menu: {
    gap: 20,
  },
  card: {
    padding: 24,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.light.tint,
    backgroundColor: Colors.light.background,
    minHeight: 120,
  },
  cardPrimary: {
    backgroundColor: Colors.light.tint,
    borderColor: Colors.light.tint,
  },
  cardPrimaryFull: {
    padding: 24,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.light.tint,
    backgroundColor: Colors.light.tint,
    minHeight: 120,
  },
  cardTitleWhite: {
    fontFamily: Fonts.hebrewBold,
    fontSize: 22,
    marginBottom: 4,
    color: '#fff',
  },
  cardDescWhite: {
    fontFamily: Fonts.hebrew,
    fontSize: 16,
    opacity: 0.9,
    color: 'rgba(255,255,255,0.95)',
  },
  cardTitleBold: {
    fontFamily: Fonts.hebrewBold,
    fontSize: 22,
    marginBottom: 4,
  },
  cardEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  cardTitle: {
    fontFamily: Fonts.hebrewBold,
    fontSize: 22,
    marginBottom: 4,
  },
  cardDesc: {
    fontFamily: Fonts.hebrew,
    fontSize: 16,
    opacity: 0.85,
  },
});
