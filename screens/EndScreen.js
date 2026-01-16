// screens/EndScreen.js
import React from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../styles/commonStyles';

export default function EndScreen({ gameState }) {
  const {
    players,
    winner,
    secretWord,
    gameLog,
    setScreen,
    setTheme,
    setSecretWord,
    setPlayers,
    setCurrentPlayer,
    setShowRole,
    setRound,
    setVotes,
    setGameLog,
    setWinner,
  } = gameState;

  const newGame = () => {
    setScreen('setup');
    setTheme('');
    setSecretWord('');
    setPlayers([]);
    setCurrentPlayer(0);
    setShowRole(false);
    setRound(1);
    setVotes({});
    setGameLog([]);
    setWinner(null);
  };

  const changePlayers = () => {
    setScreen('players');
    setTheme('');
    setSecretWord('');
    setPlayers([]);
    setCurrentPlayer(0);
    setShowRole(false);
    setRound(1);
    setVotes({});
    setGameLog([]);
    setWinner(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={commonStyles.scrollContent}>
        <View style={commonStyles.card}>
          <Text style={styles.trophyIcon}>🏆</Text>
          <Text style={styles.winnerTitle}>
            {winner === 'impostores'
              ? '👹 ¡Ganan los Impostores!'
              : '😇 ¡Ganan los Inocentes!'}
          </Text>

          <View style={styles.secretReveal}>
            <Text style={styles.secretRevealLabel}>La palabra era:</Text>
            <Text style={styles.secretRevealWord}>{secretWord}</Text>
          </View>

          <Text style={styles.rolesTitle}>Roles finales:</Text>
          <View style={styles.finalRoles}>
            {players.map((player) => (
              <View
                key={player.id}
                style={[
                  styles.roleItem,
                  player.role === 'impostor'
                    ? styles.roleItemImpostor
                    : styles.roleItemInnocent,
                  !player.active && styles.roleItemEliminated,
                ]}
              >
                <Text style={styles.roleItemText}>
                  {player.role === 'impostor' ? '👹' : '😇'} {player.name}
                </Text>
                {!player.active && (
                  <Text style={styles.eliminatedText}>Eliminado</Text>
                )}
              </View>
            ))}
          </View>

          <View style={styles.logContainer}>
            <Text style={styles.logTitle}>Historial del juego:</Text>
            {gameLog.map((log, index) => (
              <Text key={index} style={styles.logText}>
                {log}
              </Text>
            ))}
          </View>

          <TouchableOpacity
            style={[commonStyles.button, styles.resetButton]}
            onPress={newGame}
          >
            <Text style={commonStyles.buttonText}>
              Nueva partida (mismos jugadores)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[commonStyles.button, styles.changePlayersButton]}
            onPress={changePlayers}
          >
            <Text style={commonStyles.buttonText}>Cambiar jugadores</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.success,
  },
  trophyIcon: {
    fontSize: 80,
    textAlign: 'center',
    marginBottom: 16,
  },
  winnerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#374151',
    marginBottom: 16,
  },
  secretReveal: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: colors.warning,
  },
  secretRevealLabel: {
    fontSize: 14,
    color: '#92400e',
    textAlign: 'center',
    marginBottom: 4,
  },
  secretRevealWord: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#78350f',
    textAlign: 'center',
  },
  rolesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 12,
  },
  finalRoles: {
    marginBottom: 20,
  },
  roleItem: {
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  roleItemImpostor: {
    backgroundColor: '#fee2e2',
  },
  roleItemInnocent: {
    backgroundColor: '#dbeafe',
  },
  roleItemEliminated: {
    opacity: 0.5,
  },
  roleItemText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  eliminatedText: {
    fontSize: 11,
    color: colors.gray,
    fontStyle: 'italic',
  },
  logContainer: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  logTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },
  logText: {
    fontSize: 12,
    color: colors.gray,
    marginBottom: 4,
  },
  resetButton: {
    backgroundColor: colors.success,
  },
  changePlayersButton: {
    backgroundColor: colors.gray,
  },
});