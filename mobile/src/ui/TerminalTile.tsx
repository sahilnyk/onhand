import { BlurView } from "expo-blur";
import { useEffect, useRef } from "react";
import { Animated, ScrollView, Text, View, StyleSheet } from "react-native";
import { statusColor } from "./statusColor";
import type { Term } from "../state/terminals";

export function TerminalTile({ term, focused }: { term: Term; focused: boolean }) {
  const glow = statusColor(term.status);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (term.status !== "input") {
      pulseAnim.setValue(1);
      return;
    }
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.4, duration: 800, useNativeDriver: false }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: false }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [term.status, pulseAnim]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: focused ? 1 : 0.45,
          shadowColor: glow,
          shadowRadius: term.status === "input" ? pulseAnim.interpolate({
            inputRange: [1, 1.4],
            outputRange: [16, 24],
          }) : 16,
          shadowOpacity: focused ? 0.9 : 0.3,
          borderColor: glow,
        },
      ]}
    >
      <BlurView intensity={40} tint="dark" style={styles.blurView}>
        <View style={styles.screen}>
          <Text numberOfLines={1} style={[styles.title, { color: glow }]}>
            {term.title}
          </Text>
          <ScrollView>
            <Text style={styles.buffer}>{term.buffer.slice(-1500)}</Text>
          </ScrollView>
        </View>
      </BlurView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 6,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
  },
  blurView: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: "#0a0a0a",
    padding: 8,
  },
  title: {
    fontSize: 11,
    marginBottom: 4,
  },
  buffer: {
    color: "#d0d0d0",
    fontFamily: "Menlo",
    fontSize: 11,
  },
});
