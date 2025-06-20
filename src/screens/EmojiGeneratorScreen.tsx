// src/screens/EmojiGeneratorScreen.tsx
import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { Header } from '../components/Header';
import { EmojiDisplay } from '../components/EmojiDisplay';
import { InputSection } from '../components/InputSection';
import { HistorySection } from '../components/HistorySection';
import { useEmojiGenerator } from '../hooks/useEmojiGenerator';
import { commonStyles } from '../styles/commonStyles';
import { colors } from '../styles/colors';

export const EmojiGeneratorScreen: React.FC = () => {
  const {
    description,
    setDescription,
    currentEmoji,
    history,
    isLoading,
    generateEmoji,
    clearHistory,
    reuseDescription,
  } = useEmojiGenerator();

  return (
    <SafeAreaView style={commonStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <Header
        title="Emoji Generator"
        subtitle="Describe something and get an emoji!"
      />

      <EmojiDisplay emoji={currentEmoji} />

      <InputSection
        description={description}
        onDescriptionChange={setDescription}
        onGenerate={generateEmoji}
        isLoading={isLoading}
      />

      <HistorySection
        history={history}
        onClearHistory={clearHistory}
        onReuseDescription={reuseDescription}
      />
    </SafeAreaView>
  );
};