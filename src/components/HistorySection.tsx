// src/components/HistorySection.tsx
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import { EmojiResult } from '../types';
import { HistoryItem } from './HistoryItem';
import { EmptyState } from './EmptyState';
import { commonStyles } from '../styles/commonStyles';
import { colors } from '../styles/colors';

interface HistorySectionProps {
  history: EmojiResult[];
  onClearHistory: () => void;
  onReuseDescription: (description: string) => void;
}

export const HistorySection: React.FC<HistorySectionProps> = ({
  history,
  onClearHistory,
  onReuseDescription,
}) => {
  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all history?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: onClearHistory },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={commonStyles.sectionTitle}>Recent Generations</Text>
        {history.length > 0 && (
          <TouchableOpacity onPress={handleClearHistory}>
            <Text style={styles.clearButton}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {history.length === 0 ? (
          <EmptyState
            title="No generations yet!"
            subtitle="Enter a description above to get started"
          />
        ) : (
          history.map((item) => (
            <HistoryItem
              key={item.timestamp}
              item={item}
              onPress={onReuseDescription}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  clearButton: {
    color: colors.danger,
    fontSize: 16,
    fontWeight: '500',
  },
  list: {
    flex: 1,
  },
});