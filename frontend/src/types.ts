export interface Player {
  connectionId: string;
  sessionId?: string;
  name: string;
  score: number;
  wantsToPlayAgain?: boolean;
  isSpectator?: boolean;
}

export interface Game {
  gameId: string;
  ownerId: string;
  ownerSessionId?: string;
  players: Player[];
  spectators?: Player[];
  gameState: 'WAITING' | 'IN_PROGRESS' | 'ENDED';
  currentRound?: number;
  currentDescriberIndex?: number;
  secretWord?: string;
  wordOptions?: string[];
  turnState?: 'CHOOSING_WORD' | 'DESCRIBING';
  timeLimit?: number;
  maxRounds?: number;
  turnStartTime?: string;
  currentHint?: string;
}

export interface Message {
  text: string;
  type: 'guess' | 'system' | 'emoji';
  timestamp: number;
}
