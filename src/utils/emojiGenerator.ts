// src/utils/emojiGenerator.ts
import { emojiMappings } from '../data/emojiMapping';

export const generateEmojiFromDescription = (description: string): string => {
  const lowercaseDescription = description.toLowerCase();
  
  // Find matching emoji based on keywords
  for (const mapping of emojiMappings) {
    const hasMatch = mapping.keywords.some(keyword => 
      lowercaseDescription.includes(keyword)
    );
    
    if (hasMatch) {
      return mapping.emoji;
    }
  }
  
  // Return default emoji if no match found
  return '🤷';
};

export const simulateDelay = (ms: number = 500): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};