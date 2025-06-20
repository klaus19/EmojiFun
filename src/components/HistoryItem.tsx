// src/components/HistoryItem.tsx
import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { EmojiResult } from '../types';
import { colors } from '../styles/colors';

interface HistoryItemProps {
  item: EmojiResult;
  onPress: (description: string) => void;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ item, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(item.description)}
    >
      <Text style={styles.emoji}>{item.emoji}</Text>
      <View style={styles.content}>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.time}>
          {new Date(item.timestamp).toLocaleTimeString()}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  emoji: {
    fontSize: 32,
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  description: {
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 4,
    fontWeight: '500',
  },
  time: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});