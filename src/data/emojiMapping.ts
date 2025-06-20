// src/data/emojiMappings.ts
import { EmojiMapping } from '../types';

export const emojiMappings: EmojiMapping[] = [
  // Emotions
  { keywords: ['happy', 'joy', 'glad', 'cheerful', 'excited', 'smile'], emoji: '😊' },
  { keywords: ['sad', 'unhappy', 'depressed', 'down', 'cry'], emoji: '😢' },
  { keywords: ['angry', 'mad', 'furious', 'rage', 'annoyed'], emoji: '😡' },
  { keywords: ['love', 'heart', 'romance', 'crush', 'adore'], emoji: '❤️' },
  { keywords: ['laugh', 'funny', 'hilarious', 'lol', 'haha'], emoji: '😂' },
  { keywords: ['tired', 'sleepy', 'exhausted', 'sleep'], emoji: '😴' },
  { keywords: ['surprised', 'shocked', 'amazed', 'wow'], emoji: '😲' },
  { keywords: ['confused', 'puzzled', 'thinking', 'hmm'], emoji: '🤔' },
  { keywords: ['cool', 'awesome', 'sunglasses', 'chill'], emoji: '😎' },
  { keywords: ['wink', 'flirt', 'playful'], emoji: '😉' },
  
  // Animals
  { keywords: ['cat', 'kitten', 'feline', 'meow'], emoji: '🐱' },
  { keywords: ['dog', 'puppy', 'canine', 'bark', 'woof'], emoji: '🐶' },
  { keywords: ['bird', 'fly', 'tweet', 'chirp'], emoji: '🐦' },
  { keywords: ['fish', 'swim', 'ocean', 'sea'], emoji: '🐟' },
  { keywords: ['elephant', 'big', 'trunk'], emoji: '🐘' },
  { keywords: ['lion', 'king', 'roar', 'brave'], emoji: '🦁' },
  { keywords: ['monkey', 'banana', 'funny'], emoji: '🐵' },
  { keywords: ['bear', 'teddy', 'hug'], emoji: '🐻' },
  
  // Food
  { keywords: ['pizza', 'italian', 'cheese'], emoji: '🍕' },
  { keywords: ['burger', 'hamburger', 'fast food'], emoji: '🍔' },
  { keywords: ['coffee', 'caffeine', 'morning', 'wake up'], emoji: '☕' },
  { keywords: ['cake', 'birthday', 'sweet', 'dessert'], emoji: '🎂' },
  { keywords: ['apple', 'fruit', 'healthy', 'red'], emoji: '🍎' },
  { keywords: ['ice cream', 'cold', 'summer', 'sweet'], emoji: '🍦' },
  { keywords: ['beer', 'drink', 'party', 'alcohol'], emoji: '🍺' },
  { keywords: ['wine', 'glass', 'red wine', 'celebration'], emoji: '🍷' },
  
  // Activities
  { keywords: ['party', 'celebrate', 'fun', 'dance'], emoji: '🎉' },
  { keywords: ['music', 'song', 'listen', 'headphones'], emoji: '🎵' },
  { keywords: ['sports', 'football', 'soccer', 'game'], emoji: '⚽' },
  { keywords: ['basketball', 'ball', 'dunk'], emoji: '🏀' },
  { keywords: ['travel', 'vacation', 'trip', 'airplane'], emoji: '✈️' },
  { keywords: ['car', 'drive', 'road', 'automobile'], emoji: '🚗' },
  { keywords: ['book', 'read', 'study', 'learn'], emoji: '📚' },
  { keywords: ['work', 'office', 'computer', 'job'], emoji: '💼' },
  
  // Weather
  { keywords: ['sun', 'sunny', 'bright', 'hot'], emoji: '☀️' },
  { keywords: ['rain', 'wet', 'storm', 'water'], emoji: '🌧️' },
  { keywords: ['cloud', 'cloudy', 'overcast'], emoji: '☁️' },
  { keywords: ['snow', 'cold', 'winter', 'white'], emoji: '❄️' },
  { keywords: ['fire', 'hot', 'burn', 'flame'], emoji: '🔥' },
  
  // Objects
  { keywords: ['phone', 'mobile', 'call', 'smartphone'], emoji: '📱' },
  { keywords: ['money', 'cash', 'dollar', 'rich'], emoji: '💰' },
  { keywords: ['gift', 'present', 'surprise', 'box'], emoji: '🎁' },
  { keywords: ['house', 'home', 'building'], emoji: '🏠' },
  { keywords: ['tree', 'nature', 'green', 'forest'], emoji: '🌳' },
  { keywords: ['flower', 'beautiful', 'garden', 'bloom'], emoji: '🌸' },
  { keywords: ['star', 'night', 'shine', 'space'], emoji: '⭐' },
  { keywords: ['moon', 'night', 'dark', 'sleep'], emoji: '🌙' },
];