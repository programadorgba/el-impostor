// screens/GuessScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../styles/commonStyles';

export default function GuessScreen({ gameState }) {
  const { secretWord, setScreen, setWinner, gameLog, setGameLog } = gameState;
  const [guess, setGuess] = useState('');

  const checkGuess = () => {
    if (guess.toLowerCase().trim() === secretWord.toLowerCase().trim()) {
      setWinner('impostores');
      setGameLog([
        ...gameLog,
        '🎯 ¡Los impostores adivinaron la palabra secreta!',
      ]);
      setScreen('end');
    } else {
      Alert.alert(
        '❌ Incorrecto',
        'La palabra no es correcta. ¡Siguen jugando!',
        [{ text: 'Continuar', onPress: () => setScreen('voting') }]
      );
      setGameLog([...gameLog, '❌ Los impostores fallaron al adivinar']);
    }
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <View style={commonStyles.centerContent}>
        <View style={commonStyles.card}>
          <Text style={styles.guessIcon}>🎯</Text>
          <Text style={styles.guessTitle}>¡Momento decisivo!</Text>
          <Text style={styles.guessSubtitle}>
            Los impostores intentan adivinar la palabra secreta
          </Text>

          <TextInput
            style={[commonStyles.input, styles.guessInput]}
            value={guess}
            onChangeText={setGuess}
            placeholder="Escribe la palabra..."
            placeholderTextColor="#999"
            autoFocus
          />

          <TouchableOpacity
            style={[commonStyles.button, styles.confirmButton]}
            onPress={checkGuess}
          >
            <Text style={commonStyles.buttonText}>Confirmar respuesta</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[commonStyles.button, styles.cancelButton]}
            onPress={() => setScreen('voting')}
          >
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  guessIcon: {
    fontSize: 64,
    textAlign: 'center',
    marginBottom: 16,
  },
  guessTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#374151',
    marginBottom: 8,
  },
  guessSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: colors.gray,
    marginBottom: 24,
  },
  guessInput: {
    fontSize: 18,
    marginTop: 0,
  },
  confirmButton: {
    backgroundColor: colors.danger,
  },
  cancelButton: {
    backgroundColor: '#e5e7eb',
  },
  cancelButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: 'bold',
  },
});