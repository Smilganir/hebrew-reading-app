import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  Switch,
  TouchableOpacity,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { SENTENCES, type Sentence } from '@/data/sentences';

const NIQQUD_KEY = '@hebrew_reading_niqqud';

export default function SentencesScreen() {
  const [withNiqqud, setWithNiqqud] = useState(true);
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const sentence: Sentence | undefined = SENTENCES[index];

  const loadPreference = useCallback(async () => {
    try {
      const v = await AsyncStorage.getItem(NIQQUD_KEY);
      setWithNiqqud(v !== 'false');
    } catch {
      // ignore
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    loadPreference();
  }, [loadPreference]);

  const toggleNiqqud = useCallback(async (value: boolean) => {
    setWithNiqqud(value);
    try {
      await AsyncStorage.setItem(NIQQUD_KEY, value ? 'true' : 'false');
    } catch {
      // ignore
    }
  }, []);

  const goNext = useCallback(() => {
    if (index < SENTENCES.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setIndex(0);
    }
  }, [index]);

  const goPrev = useCallback(() => {
    if (index > 0) {
      setIndex((i) => i - 1);
    } else {
      setIndex(SENTENCES.length - 1);
    }
  }, [index]);

  if (!loaded || !sentence) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText style={styles.hebrew}>טוֹעֵן...</ThemedText>
      </ThemedView>
    );
  }

  const text = withNiqqud ? sentence.withNiqqud : sentence.withoutNiqqud;

  return (
    <ThemedView style={styles.container}>
      <View style={styles.toolbar}>
        <Link href="/(tabs)" asChild>
          <TouchableOpacity style={styles.backBtn}>
            <ThemedText style={styles.hebrew}>← חֲזָרָה</ThemedText>
          </TouchableOpacity>
        </Link>
        <View style={styles.switchRow}>
          <ThemedText style={styles.hebrew}>עִם נִקּוּד</ThemedText>
          <Switch
            value={withNiqqud}
            onValueChange={toggleNiqqud}
            trackColor={{ false: '#ccc', true: Colors.light.tint }}
            thumbColor="#fff"
          />
        </View>
      </View>

      <View style={styles.sentenceArea}>
        <ThemedText style={styles.sentenceText}>{text}</ThemedText>
      </View>

      <View style={styles.pagination}>
        <ThemedText style={styles.hebrew}>
          {index + 1} / {SENTENCES.length}
        </ThemedText>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.navBtn} onPress={goPrev}>
          <ThemedText style={styles.navBtnTextBold}>
            הַקּוֹדֶם
          </ThemedText>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navBtnPrimaryFull}
          onPress={goNext}
        >
          <ThemedText style={styles.navBtnTextPrimaryFull}>
            הַבָּא →
          </ThemedText>
        </TouchableOpacity>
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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  backBtn: {
    padding: 8,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sentenceArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 24,
  },
  sentenceText: {
    fontFamily: Fonts.hebrew,
    fontSize: 28,
    lineHeight: 42,
    textAlign: 'center',
  },
  pagination: {
    alignItems: 'center',
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    paddingBottom: 32,
  },
  navBtn: {
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.light.tint,
    minWidth: 120,
    alignItems: 'center',
  },
  navBtnPrimary: {
    backgroundColor: Colors.light.tint,
    borderColor: Colors.light.tint,
  },
  navBtnPrimaryFull: {
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.light.tint,
    backgroundColor: Colors.light.tint,
    minWidth: 120,
    alignItems: 'center',
  },
  navBtnText: {
    fontSize: 18,
  },
  navBtnTextBold: {
    fontSize: 18,
    fontFamily: Fonts.hebrewBold,
  },
  navBtnTextPrimary: {
    color: '#fff',
  },
  navBtnTextPrimaryFull: {
    fontSize: 18,
    color: '#fff',
    fontFamily: Fonts.hebrewBold,
  },
  hebrew: {
    fontFamily: Fonts.hebrew,
    fontSize: 16,
  },
});
