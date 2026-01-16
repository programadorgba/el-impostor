// screens/PlayersScreen.js
import React from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../styles/commonStyles';

export default function PlayersScreen({ gameState }) {
  const { playerNames, setPlayerNames, setScreen } = gameState;

  const addPlayerField = () => {
    setPlayerNames([...playerNames, '']);
  };

  const removePlayerField = (index) => {
    if (playerNames.length > 3) {
      const newNames = playerNames.filter((_, i) => i !== index);
      setPlayerNames(newNames);
    }
  };

  const updatePlayerName = (index, name) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const goToGameSetup = () => {
    const validNames = playerNames.filter((name) => name.trim());

    if (validNames.length < 3) {
      Alert.alert('Error', 'Necesitas al menos 3 jugadores');
      return;
    }

    setPlayerNames(validNames);
    setScreen('setup');
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView contentContainerStyle={commonStyles.scrollContent}>
        <View style={commonStyles.header}>
          <Text style={commonStyles.headerIcon}>🎭</Text>
          <Text style={commonStyles.title}>El Impostor</Text>
          <Text style={commonStyles.subtitle}>Añade los jugadores</Text>
        </View>

        <View style={commonStyles.card}>
          {playerNames.map((name, index) => (
            <View key={index} style={styles.playerInputRow}>
              <TextInput
                style={[commonStyles.input, styles.playerInput]}
                value={name}
                onChangeText={(text) => updatePlayerName(index, text)}
                placeholder={`Jugador ${index + 1}`}
                placeholderTextColor="#999"
                autoCapitalize="words"
              />
              {playerNames.length > 3 && (
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removePlayerField(index)}
                >
                  <Text style={styles.removeButtonText}>✕</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}

          <TouchableOpacity style={styles.addPlayerButton} onPress={addPlayerField}>
            <Text style={styles.addPlayerButtonText}>+ Añadir jugador</Text>
          </TouchableOpacity>

          <Text style={commonStyles.info}>
            Mínimo 3 jugadores • A partir de 5 habrá múltiples impostores
          </Text>

          <TouchableOpacity style={commonStyles.button} onPress={goToGameSetup}>
            <Text style={commonStyles.buttonText}>Continuar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  playerInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  playerInput: {
    flex: 1,
    marginBottom: 0,
  },
  removeButton: {
    marginLeft: 8,
    width: 40,
    height: 40,
    backgroundColor: colors.danger,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  addPlayerButton: {
    backgroundColor: '#e0e7ff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
  },
  addPlayerButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});