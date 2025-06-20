// src/components/EmojiDisplay.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { commonStyles } from '../styles/commonStyles';

interface EmojiDisplayProps {
  emoji: string;
}

export const EmojiDisplay: React.FC<EmojiDisplayProps> = ({ emoji }) => {
  return (
    <View style={[commonStyles.card, styles.container]}>
      <Text style={styles.emoji}>{emoji}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
  },
  emoji: {
    fontSize: 100,
  },
});