import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [email, setEmail] = useState('');
  const theme = useTheme();

  if (isSignedIn) {
    return (
      <ThemedView style={styles.screen}>
        <SafeAreaView style={styles.safeArea}>
          <ThemedView style={styles.card}>
            <ThemedText type="title">Home</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.bodyText}>
              Your first hybrid app is running. Next we can connect real login,
              database, AI features, and payments when you are ready.
            </ThemedText>

            <View style={styles.statsGrid}>
              <ThemedView type="backgroundElement" style={styles.statBox}>
                <ThemedText type="smallBold">Platform</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  iOS + Android
                </ThemedText>
              </ThemedView>
              <ThemedView type="backgroundElement" style={styles.statBox}>
                <ThemedText type="smallBold">Status</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  Demo ready
                </ThemedText>
              </ThemedView>
            </View>

            <Pressable style={styles.secondaryButton} onPress={() => setIsSignedIn(false)}>
              <ThemedText type="smallBold">Sign out</ThemedText>
            </Pressable>
          </ThemedView>
        </SafeAreaView>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.card}>
          <ThemedView style={styles.badge}>
            <ThemedText type="smallBold">Expo starter</ThemedText>
          </ThemedView>

          <ThemedText type="title" style={styles.title}>
            Build once. Launch on iOS and Android.
          </ThemedText>

          <ThemedText themeColor="textSecondary" style={styles.bodyText}>
            This is the first screen of your mobile app. Codex can now turn this
            into your real product step by step.
          </ThemedText>

          <View style={styles.form}>
            <TextInput
              autoCapitalize="none"
              keyboardType="email-address"
              onChangeText={setEmail}
              placeholder="Email address"
              placeholderTextColor={theme.textSecondary}
              style={[
                styles.input,
                {
                  borderColor: theme.backgroundSelected,
                  color: theme.text,
                },
              ]}
              value={email}
            />

            <Pressable style={styles.primaryButton} onPress={() => setIsSignedIn(true)}>
              <ThemedText type="smallBold" style={styles.primaryButtonText}>
                Continue
              </ThemedText>
            </Pressable>
          </View>

          <ThemedText type="small" themeColor="textSecondary" style={styles.footerText}>
            Demo login for now. Real authentication comes later.
          </ThemedText>
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.four,
    paddingVertical: Spacing.five,
  },
  title: {
    maxWidth: 520,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#9CA3AF',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  bodyText: {
    fontSize: 17,
    lineHeight: 25,
    maxWidth: 560,
  },
  form: {
    gap: Spacing.three,
    maxWidth: 460,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    minHeight: 52,
    paddingHorizontal: Spacing.three,
    fontSize: 16,
  },
  primaryButton: {
    minHeight: 52,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F766E',
  },
  primaryButtonText: {
    color: '#FFFFFF',
  },
  secondaryButton: {
    minHeight: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 180,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  statBox: {
    minWidth: 150,
    borderRadius: 8,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  footerText: {
    maxWidth: 460,
  },
});
