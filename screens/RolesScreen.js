// screens/RolesScreen.js
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { commonStyles, roleStyles, colors } from '../styles/commonStyles';
import { getImpostorTeam, getActivePlayers } from '../logic/gameLogic';

export default function RolesScreen({ gameState }) {
  const {
    players,
    currentPlayer,
    showRole,
    setShowRole,
    setCurrentPlayer,
    setScreen,
    setVotes,
    theme,
    secretWord,
  } = gameState;

  const activePlayers = getActivePlayers(players);
  const currentPlayerData = players[currentPlayer];
  const impostorTeam = getImpostorTeam(players);

  const nextPlayer = () => {
    setShowRole(false);
    const currentIndex = activePlayers.findIndex(
      (p) => p.id === players[currentPlayer].id
    );

    if (currentIndex < activePlayers.length - 1) {
      const nextActivePlayer = activePlayers[currentIndex + 1];
      setCurrentPlayer(players.findIndex((p) => p.id === nextActivePlayer.id));
    } else {
      setScreen('voting');
      setVotes({});
    }
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <View style={commonStyles.centerContent}>
        <View style={commonStyles.card}>
          <Text style={styles.roundText}>Revelación de Roles</Text>
          <Text style={styles.playerTurn}>
            Turno de {currentPlayerData?.name}
          </Text>

          <View style={styles.roleRevealBox}>
            <Text style={styles.roleInstruction}>
              {showRole
                ? 'Tu rol es:'
                : `Pasa el móvil a ${currentPlayerData?.name}`}
            </Text>

            {!showRole ? (
              <TouchableOpacity
                style={styles.revealButton}
                onPress={() => setShowRole(true)}
              >
                <Text style={commonStyles.buttonText}>👁️ Ver mi rol</Text>
              </TouchableOpacity>
            ) : (
              <View>
                <View
                  style={[
                    roleStyles.roleCard,
                    currentPlayerData?.role === 'impostor'
                      ? roleStyles.impostorCard
                      : roleStyles.innocentCard,
                  ]}
                >
                  <Text style={roleStyles.roleEmoji}>
                    {currentPlayerData?.role === 'impostor' ? '👹' : '😇'}
                  </Text>
                  <Text style={roleStyles.roleTitle}>
                    {currentPlayerData?.role === 'impostor'
                      ? 'IMPOSTOR'
                      : 'INOCENTE'}
                  </Text>
                  {currentPlayerData?.role === 'impostor' ? (
                    <View>
                      <Text style={roleStyles.roleDetail}>
                        Tema: <Text style={styles.bold}>{theme}</Text>
                      </Text>

                      {impostorTeam.length > 1 && (
                        <View style={roleStyles.teamSection}>
                          <Text style={roleStyles.teamTitle}>
                            👹 Tus compañeros impostores:
                          </Text>
                          {impostorTeam
                            .filter((p) => p.id !== currentPlayerData.id)
                            .map((teammate) => (
                              <Text key={teammate.id} style={roleStyles.teammate}>
                                • {teammate.name}
                              </Text>
                            ))}
                        </View>
                      )}

                      <Text style={roleStyles.roleHint}>
                        Debéis adivinar la palabra secreta sin ser descubiertos
                      </Text>
                    </View>
                  ) : (
                    <View>
                      <Text style={roleStyles.roleDetail}>Tema: {theme}</Text>
                      <Text style={roleStyles.secretWordText}>{secretWord}</Text>
                      <Text style={roleStyles.roleHint}>
                        Di una palabra relacionada para encontrar al impostor
                      </Text>
                    </View>
                  )}
                </View>

                <TouchableOpacity
                  style={[commonStyles.button, styles.nextButton]}
                  onPress={nextPlayer}
                >
                  <Text style={commonStyles.buttonText}>Siguiente jugador</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <Text style={styles.activePlayersText}>
            Jugadores: {activePlayers.length}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  roundText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#374151',
    marginBottom: 8,
  },
  playerTurn: {
    fontSize: 16,
    textAlign: 'center',
    color: colors.gray,
    marginBottom: 20,
  },
  roleRevealBox: {
    backgroundColor: '#f9fafb',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  roleInstruction: {
    textAlign: 'center',
    fontSize: 16,
    color: '#374151',
    marginBottom: 16,
  },
  revealButton: {
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  bold: {
    fontWeight: 'bold',
  },
  nextButton: {
    backgroundColor: colors.success,
  },
  activePlayersText: {
    textAlign: 'center',
    color: colors.gray,
    fontSize: 14,
  },
});