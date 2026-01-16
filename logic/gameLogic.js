// logic/gameLogic.js - Lógica del juego

export const determineImpostors = (numPlayers) => {
  if (numPlayers < 5) return 1;
  
  if (numPlayers >= 5 && numPlayers <= 7) {
    return Math.random() < 0.5 ? 1 : 2;
  }
  
  if (numPlayers >= 8 && numPlayers <= 10) {
    return Math.random() < 0.5 ? 2 : 3;
  }
  
  return Math.random() < 0.5 ? 3 : 4;
};

export const initializePlayers = (playerNames, numImpostors) => {
  const playerList = [];

  for (let i = 0; i < playerNames.length; i++) {
    playerList.push({
      id: i + 1,
      name: playerNames[i],
      role: i < numImpostors ? 'impostor' : 'inocente',
      active: true,
    });
  }

  // Mezclar roles aleatoriamente
  for (let i = playerList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [playerList[i].role, playerList[j].role] = [
      playerList[j].role,
      playerList[i].role,
    ];
  }

  return playerList;
};

export const calculateVoteResult = (votes, players) => {
  const voteCounts = {};
  
  Object.values(votes).forEach((targetId) => {
    voteCounts[targetId] = (voteCounts[targetId] || 0) + 1;
  });

  const maxVotes = Math.max(...Object.values(voteCounts));
  const eliminatedId = Object.keys(voteCounts).find(
    (id) => voteCounts[id] === maxVotes
  );

  return eliminatedId ? parseInt(eliminatedId) : null;
};

export const checkWinCondition = (players) => {
  const activeImpostors = players.filter(
    (p) => p.active && p.role === 'impostor'
  ).length;
  
  const activeInnocents = players.filter(
    (p) => p.active && p.role === 'inocente'
  ).length;

  if (activeImpostors === 0) {
    return 'inocentes';
  }

  if (activeInnocents <= activeImpostors) {
    return 'impostores';
  }

  return null;
};

export const getImpostorTeam = (players) => {
  return players.filter(p => p.role === 'impostor');
};

export const getActivePlayers = (players) => {
  return players.filter(p => p.active);
};