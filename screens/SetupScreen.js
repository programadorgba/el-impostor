// screens/SetupScreen.js
import React from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles } from '../styles/commonStyles';
import { determineImpostors, initializePlayers } from '../logic/gameLogic';

export default function SetupScreen({ gameState }) {
  const {
    playerNames,
    theme,
    setTheme,
    secretWord,
    setSecretWord,
    setPlayers,
    setCurrentPlayer,
    setScreen,
    setGameLog,
  } = gameState;

  const startGame = () => {
    if (!theme.trim() || !secretWord.trim()) {
      Alert.alert('Error', 'Por favor completa el tema y la palabra secreta');
      return;
    }

    const numPlayers = playerNames.length;
    const numImpostors = determineImpostors(numPlayers);

    Alert.alert(
      '🎮 Información de la partida',
      `Hay ${numImpostors} impostor${numImpostors > 1 ? 'es' : ''} en esta partida\n\n` +
        `👹 ${numImpostors} Impostor${numImpostors > 1 ? 'es' : ''}\n` +
        `😇 ${numPlayers - numImpostors} Inocentes`,
      [
        {
          text: 'Comenzar',
          onPress: () => {
            const playerList = initializePlayers(playerNames, numImpostors);
            setPlayers(playerList);
            setCurrentPlayer(0);
            setScreen('reveal');
            setGameLog([`🎮 Juego iniciado con ${numImpostors} impostor(es)`]);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScrollView contentContainerStyle={commonStyles.scrollContent}>
        <View style={commonStyles.header}>
          <Text style={commonStyles.headerIcon}>🎮</Text>
          <Text style={commonStyles.title}>Configurar Partida</Text>
          <Text style={commonStyles.subtitle}>
            {playerNames.length} jugadores listos
          </Text>
        </View>

        <View style={commonStyles.card}>
          <Text style={commonStyles.label}>Tema del juego</Text>
          <TextInput
            style={commonStyles.input}
            value={theme}
            onChangeText={setTheme}
            placeholder="ej: Animales, Países, Comidas..."
            placeholderTextColor="#999"
          />

          <Text style={commonStyles.label}>Palabra secreta</Text>
          <TextInput
            style={commonStyles.input}
            value={secretWord}
            onChangeText={setSecretWord}
            placeholder="ej: Perro, España, Pizza..."
            placeholderTextColor="#999"
          />

          <TouchableOpacity style={commonStyles.button} onPress={startGame}>
            <Text style={commonStyles.buttonText}>Iniciar Juego</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[commonStyles.button, commonStyles.buttonSecondary]}
            onPress={() => setScreen('players')}
          >
            <Text style={commonStyles.buttonText}>Cambiar jugadores</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}