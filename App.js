// App.js - Archivo principal
import React, { useState } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import PlayersScreen from './screens/PlayersScreen';
import SetupScreen from './screens/SetupScreen';
import RolesScreen from './screens/RolesScreen';
import VotingScreen from './screens/VotingScreen';
import GuessScreen from './screens/GuessScreen';
import EndScreen from './screens/EndScreen';

export default function App() {
  const [screen, setScreen] = useState('players');
  const [playerNames, setPlayerNames] = useState(['']);
  const [theme, setTheme] = useState('');
  const [secretWord, setSecretWord] = useState('');
  const [players, setPlayers] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [showRole, setShowRole] = useState(false);
  const [round, setRound] = useState(1);
  const [votes, setVotes] = useState({});
  const [gameLog, setGameLog] = useState([]);
  const [winner, setWinner] = useState(null);

  const gameState = {
    screen,
    setScreen,
    playerNames,
    setPlayerNames,
    theme,
    setTheme,
    secretWord,
    setSecretWord,
    players,
    setPlayers,
    currentPlayer,
    setCurrentPlayer,
    showRole,
    setShowRole,
    round,
    setRound,
    votes,
    setVotes,
    gameLog,
    setGameLog,
    winner,
    setWinner,
  };

  const renderScreen = () => {
    switch (screen) {
      case 'players':
        return <PlayersScreen gameState={gameState} />;
      case 'setup':
        return <SetupScreen gameState={gameState} />;
      case 'reveal':
        return <RolesScreen gameState={gameState} />;
      case 'voting':
        return <VotingScreen gameState={gameState} />;
      case 'impostor-guess':
        return <GuessScreen gameState={gameState} />;
      case 'end':
        return <EndScreen gameState={gameState} />;
      default:
        return <PlayersScreen gameState={gameState} />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      {renderScreen()}
    </SafeAreaProvider>
  );
}