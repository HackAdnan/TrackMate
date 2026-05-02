// app/(tabs)/landing.tsx
import { useRef, useEffect } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity,
  Animated, Dimensions, ScrollView, Platform,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const FEATURES = [
  { icon: "🔥", title: "Priority Levels",  desc: "High, medium, low — always know what matters most." },
  { icon: "🗂",  title: "Smart Categories", desc: "Work, Personal, Health, Study and more." },
  { icon: "📅", title: "Deadlines",         desc: "Set due dates and get overdue alerts instantly." },
  { icon: "🔍", title: "Search & Filter",   desc: "Find any task in seconds across all categories." },
  { icon: "☁️", title: "Firebase Sync",     desc: "Your tasks saved to the cloud in real-time." },
  { icon: "✉️", title: "Email Reports",     desc: "Send your full task list to any email address." },
];

const STATS = [
  { num: "∞",   label: "Tasks" },
  { num: "6",   label: "Categories" },
  { num: "3",   label: "Priority levels" },
  { num: "100%", label: "Free" },
];

export default function LandingScreen() {
  const insets = useSafeAreaInsets();

  // Animations
  const fadeIn   = useRef(new Animated.Value(0)).current;
  const slideUp  = useRef(new Animated.Value(40)).current;
  const pulse    = useRef(new Animated.Value(1)).current;
  const cardFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeIn,  { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(slideUp, { toValue: 0, duration: 700, useNativeDriver: true }),
      ]),
      Animated.timing(cardFade, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.06, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1,    duration: 1200, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces
      >
        {/* ── Hero ──────────────────────────────────────────── */}
        <Animated.View style={[styles.hero, { opacity: fadeIn, transform: [{ translateY: slideUp }] }]}>

          {/* Decorative blobs */}
          <View style={[styles.blob, styles.blob1]} />
          <View style={[styles.blob, styles.blob2]} />

          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>✦  Powered by Firebase</Text>
            </View>
          </View>

          <Text style={styles.heroTitle}>
            Your tasks,{"\n"}
            <Text style={styles.heroAccent}>beautifully</Text>
            {"\n"}organised.
          </Text>

          <Text style={styles.heroSub}>
            TrackMate turns your chaotic to-do list into a calm,
            structured workflow — on mobile and web.
          </Text>

          {/* CTA */}
          <Animated.View style={{ transform: [{ scale: pulse }] }}>
            <TouchableOpacity
              style={styles.ctaBtn}
              onPress={() => router.push("/(tabs)")}
              activeOpacity={0.85}
            >
              <Text style={styles.ctaBtnText}>Track your Tasks  →</Text>
            </TouchableOpacity>
          </Animated.View>

          <Text style={styles.ctaNote}>No signup needed · Free forever</Text>
        </Animated.View>

        {/* ── Stats strip ───────────────────────────────────── */}
        <Animated.View style={[styles.statsRow, { opacity: cardFade }]}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statNum}>{s.num}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </Animated.View>

        {/* ── Features ──────────────────────────────────────── */}
        <Animated.View style={[styles.section, { opacity: cardFade }]}>
          <Text style={styles.sectionLabel}>FEATURES</Text>
          <Text style={styles.sectionTitle}>Everything you need</Text>

          <View style={styles.featureGrid}>
            {FEATURES.map((f) => (
              <View key={f.title} style={styles.featureCard}>
                <Text style={styles.featureIcon}>{f.icon}</Text>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureDesc}>{f.desc}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* ── Bottom CTA ────────────────────────────────────── */}
        <Animated.View style={[styles.bottomCta, { opacity: cardFade }]}>
          <Text style={styles.bottomCtaTitle}>Ready to get things done?</Text>
          <TouchableOpacity
            style={styles.ctaBtnOutline}
            onPress={() => router.push("/(tabs)")}
            activeOpacity={0.8}
          >
            <Text style={styles.ctaBtnOutlineText}>Get Started  →</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* ── Footer ────────────────────────────────────────── */}
        <Text style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          TrackMate · Built with Expo & Firebase
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root:   { flex: 1, backgroundColor: "#0f0c29" },
  scroll: { flexGrow: 1 },

  // Hero
  hero: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 32,
    overflow: "hidden",
  },
  blob: {
    position: "absolute",
    borderRadius: 999,
    opacity: 0.18,
  },
  blob1: {
    width: 280, height: 280,
    backgroundColor: "#7c3aed",
    top: -60, right: -80,
  },
  blob2: {
    width: 200, height: 200,
    backgroundColor: "#4f46e5",
    top: 120, left: -60,
  },

  badgeRow: { flexDirection: "row", marginBottom: 20 },
  badge: {
    backgroundColor: "rgba(124,58,237,0.25)",
    borderWidth: 1,
    borderColor: "rgba(167,139,250,0.4)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  badgeText: { color: "#c4b5fd", fontSize: 12, fontWeight: "600", letterSpacing: 0.3 },

  heroTitle: {
    fontSize: 42,
    fontWeight: "800",
    color: "#ffffff",
    lineHeight: 50,
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  heroAccent: {
    color: "#a78bfa",
    fontStyle: "italic",
  },
  heroSub: {
    fontSize: 15,
    color: "#a1a1aa",
    lineHeight: 24,
    marginBottom: 32,
    maxWidth: 320,
  },

  ctaBtn: {
    backgroundColor: "#7c3aed",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignSelf: "flex-start",
    shadowColor: "#7c3aed",
    shadowOpacity: 0.5,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  ctaBtnText: { color: "#fff", fontWeight: "800", fontSize: 16, letterSpacing: 0.2 },
  ctaNote:    { color: "#52525b", fontSize: 12, marginTop: 12 },

  // Stats
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginBottom: 32,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
  },
  statNum:   { color: "#a78bfa", fontSize: 20, fontWeight: "800" },
  statLabel: { color: "#71717a", fontSize: 10, marginTop: 2, textAlign: "center" },

  // Features
  section: { paddingHorizontal: 20, marginBottom: 32 },
  sectionLabel: {
    color: "#7c3aed",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 6,
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 20,
    letterSpacing: -0.3,
  },
  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  featureCard: {
    width: (width - 52) / 2,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    borderRadius: 16,
    padding: 16,
  },
  featureIcon:  { fontSize: 22, marginBottom: 8 },
  featureTitle: { color: "#e4e4e7", fontSize: 13, fontWeight: "700", marginBottom: 4 },
  featureDesc:  { color: "#71717a", fontSize: 11, lineHeight: 16 },

  // Bottom CTA
  bottomCta: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: "rgba(124,58,237,0.15)",
    borderWidth: 1,
    borderColor: "rgba(124,58,237,0.3)",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
  },
  bottomCtaTitle: {
    color: "#e4e4e7",
    fontSize: 20,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 20,
    letterSpacing: -0.2,
  },
  ctaBtnOutline: {
    borderWidth: 1.5,
    borderColor: "#7c3aed",
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 28,
  },
  ctaBtnOutlineText: { color: "#a78bfa", fontWeight: "700", fontSize: 15 },

  footer: {
    textAlign: "center",
    color: "#3f3f46",
    fontSize: 11,
    paddingTop: 8,
  },
});