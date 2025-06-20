// src/hooks/useEmojiGenerator.ts
import { useState } from 'react';
import { Alert } from 'react-native';
import { EmojiResult } from '../types';
import { generateEmojiFromDescription, simulateDelay } from '../utils/emojiGenerator';

export const useEmojiGenerator = () => {
  const [description, setDescription] = useState<string>('');
  const [currentEmoji, setCurrentEmoji] = useState<string>('🤖');
  const [history, setHistory] = useState<EmojiResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const generateEmoji = async (): Promise<void> => {
    if (!description.trim()) {
      Alert.alert('Empty Description', 'Please enter a description to generate an emoji!');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call delay
      await simulateDelay();

      const foundEmoji = generateEmojiFromDescription(description);

      // Create result object
      const result: EmojiResult = {
        emoji: foundEmoji,
        description: description,
        timestamp: Date.now(),
      };

      // Update state
      setCurrentEmoji(foundEmoji);
      setHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results
      setDescription(''); // Clear input
    } catch (error) {
      Alert.alert('Error', 'Failed to generate emoji. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = (): void => {
    setHistory([]);
  };

  const reuseDescription = (desc: string): void => {
    setDescription(desc);
  };

  return {
    description,
    setDescription,
    currentEmoji,
    history,
    isLoading,
    generateEmoji,
    clearHistory,
    reuseDescription,
  };
};