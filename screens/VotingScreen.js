// screens/VotingScreen.js
import React from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, colors } from '../styles/commonStyles';
import {
  getActivePlayers,
  calculateVoteResult,
  checkWinCondition,
} from '../logic/gameLogic';

export default function VotingScreen({ gameState }) {
  const {
    players,
    round,
    votes,
    setVotes,
    setPlayers,
    setRound,
    setScreen,
    setWinner,
    gameLog,
    setGameLog,
  } = gameState;

  const activePlayers = getActivePlayers(players);

  const castVote = (voterId, targetId) => {
    setVotes((prev) => ({ ...prev, [voterId]: targetId }));
  };

  const finishVoting = () => {
    if (Object.keys(votes).length < activePlayers.length) {
      Alert.alert('Error', 'Todos los jugadores deben votar');
      return;
    }

    const eliminatedId = calculateVoteResult(votes, players);

    if (eliminatedId) {
      const eliminatedPlayer = players.find((p) => p.id === eliminatedId);
      eliminatedPlayer.active = false;

      setGameLog([
        ...gameLog,
        `🗳️ Ronda ${round}: ${eliminatedPlayer.name} fue eliminado (${
          eliminatedPlayer.role === 'impostor'
            ? '👹 Era impostor!'
            : '😇 Era inocente'
        })`,
      ]);

      const winner = checkWinCondition(players);

      if (winner) {
        setWinner(winner);
        setScreen('end');
        return;
      }

      const remainingImpostors = players.filter(
        (p) => p.active && p.role === 'impostor'
      ).length;
      const remainingInnocents = players.filter(
        (p) => p.active && p.role === 'inocente'
      ).length;

      Alert.alert(
        'Jugador eliminado',
        `${eliminatedPlayer.name} ha sido eliminado.\n${
          eliminatedPlayer.role === 'impostor'
            ? '👹 ¡Era un impostor!'
            : '😇 Era inocente...'
        }\n\nQuedan:\n👹 ${remainingImpostors} impostor(es)\n😇 ${remainingInnocents} inocente(s)`,
        [
          {
            text: 'Continuar',
            onPress: () => {
              setRound(round + 1);
              setVotes({});
            },
          },
        ]
      );
    }
  };

  const impostorGuess = () => {
    setScreen('impostor-guess');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={commonStyles.scrollContent}>
        <Text style={styles.votingTitle}>🗳️ Votación - Ronda {round}</Text>

        <View style={styles.votingInfo}>
          <Text style={styles.votingInfoText}>
            Cada jugador vota a quien cree que es impostor
          </Text>
          <Text style={styles.votingInfoSubtext}>
            👹 {players.filter((p) => p.active && p.role === 'impostor').length}{' '}
            impostor(es) • 😇{' '}
            {players.filter((p) => p.active && p.role === 'inocente').length}{' '}
            inocente(s)
          </Text>
        </View>

        {activePlayers.map((voter) => (
          <View key={voter.id} style={styles.voterCard}>
            <Text style={styles.voterName}>{voter.name} vota a:</Text>
            <View style={styles.voteOptions}>
              {activePlayers
                .filter((p) => p.id !== voter.id)
                .map((target) => (
                  <TouchableOpacity
                    key={target.id}
                    style={[
                      styles.voteButton,
                      votes[voter.id] === target.id && styles.voteButtonSelected,
                    ]}
                    onPress={() => castVote(voter.id, target.id)}
                  >
                    <Text
                      style={[
                        styles.voteButtonText,
                        votes[voter.id] === target.id &&
                          styles.voteButtonTextSelected,
                      ]}
                    >
                      {target.name}
                    </Text>
                  </TouchableOpacity>
                ))}
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={[
            commonStyles.button,
            styles.finishVotingButton,
            Object.keys(votes).length < activePlayers.length &&
              styles.buttonDisabled,
          ]}
          onPress={finishVoting}
          disabled={Object.keys(votes).length < activePlayers.length}
        >
          <Text style={commonStyles.buttonText}>Finalizar votación</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[commonStyles.button, styles.guessButton]}
          onPress={impostorGuess}
        >
          <Text style={commonStyles.buttonText}>👹 Impostor adivina</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary,
  },
  votingTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 16,
  },
  votingInfo: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  votingInfoText: {
    textAlign: 'center',
    color: '#92400e',
    fontSize: 14,
    marginBottom: 4,
  },
  votingInfoSubtext: {
    textAlign: 'center',
    color: '#92400e',
    fontSize: 12,
    fontWeight: 'bold',
  },
  voterCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  voterName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#374151',
  },
  voteOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  voteButton: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    minWidth: '47%',
    marginRight: '2%',
    marginBottom: 8,
    alignItems: 'center',
  },
  voteButtonSelected: {
    backgroundColor: colors.danger,
    borderColor: colors.danger,
  },
  voteButtonText: {
    color: '#374151',
    fontWeight: '600',
  },
  voteButtonTextSelected: {
    color: colors.white,
  },
  finishVotingButton: {
    backgroundColor: colors.danger,
  },
  guessButton: {
    backgroundColor: '#7c3aed',
  },
  buttonDisabled: {
    backgroundColor: '#9ca3af',
  },
});