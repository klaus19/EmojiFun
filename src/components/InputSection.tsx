// src/components/InputSection.tsx
import React from 'react';
import { View, TextInput, TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { commonStyles } from '../styles/commonStyles';
import { colors } from '../styles/colors';

interface InputSectionProps {
  description: string;
  onDescriptionChange: (text: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({
  description,
  onDescriptionChange,
  onGenerate,
  isLoading,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={[commonStyles.textInput, styles.textInput]}
        placeholder="Enter a description (e.g., 'happy cat eating pizza')"
        placeholderTextColor={colors.placeholder}
        value={description}
        onChangeText={onDescriptionChange}
        multiline={true}
        numberOfLines={3}
        textAlignVertical="top"
      />
      
      <TouchableOpacity
        style={[commonStyles.button, isLoading && commonStyles.buttonDisabled]}
        onPress={onGenerate}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color={colors.white} size="small" />
        ) : (
          <Text style={commonStyles.buttonText}>Generate Emoji 🎲</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  textInput: {
    marginBottom: 16,
    minHeight: 80,
  },
});