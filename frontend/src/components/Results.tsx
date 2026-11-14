import type { Player } from '../types';
import Avatar from './Avatar';

interface ResultsProps {
  players: Player[];
  rounds: number;
  isOwner: boolean;
  onPlayAgain: () => void;
  onBackToLobby: () => void;
}

export default function Results({ players, rounds, isOwner, onPlayAgain, onBackToLobby }: ResultsProps) {
  return (
    <div className="ended-wrap" data-screen-label="04 Results">
      <div className="ended-confetti" aria-hidden="true">
        <span>🎉</span><span>🏆</span><span>✨</span>
      </div>
      <p className="eyebrow ended-eyebrow">Final · {rounds} rounds played</p>
      <h1 className="ended-title">
        <em>{players.length > 1 ? players[0].name : 'Winner'}</em> takes the crown
      </h1>
      <p className="ended-sub">Great game. {players[0]?.score || 0} points across {rounds} rounds.</p>
      <span className="sr-only">Final Scores:</span>

      {players.length > 0 && (
        <div className="podium">
          {players[1] && (
            <div className="podium-step second">
              <div className="medal">🥈</div>
              <div className="nm">{players[1].name}</div>
              <div className="pts">{players[1].score} pts</div>
            </div>
          )}
          <div className="podium-step first">
            <div className="medal">🥇</div>
            <div className="nm">{players[0].name}</div>
            <div className="pts">{players[0].score} pts</div>
            <span className="sr-only">{players[0].score}</span>
          </div>
          {players[2] && (
            <div className="podium-step third">
              <div className="medal">🥉</div>
              <div className="nm">{players[2].name}</div>
              <div className="pts">{players[2].score} pts</div>
            </div>
          )}
        </div>
      )}

      <div className="also-ran">
        {players.slice(3).map((player, index) => (
          <div key={player.connectionId || player.name} className="card-flat result-row">
            <span className="rank">#{index + 4}</span>
            <Avatar name={player.name} color="var(--bg-2)" size={28} />
            <span className="name">{player.name} {player.wantsToPlayAgain && '↻'}</span>
            <span className="score">{player.score} pts</span>
          </div>
        ))}
      </div>

      <div className="game-ended-actions">
        <button onClick={onPlayAgain} className="btn btn-primary btn-lg">
          {isOwner ? 'Play Again' : 'Rejoin Game'}
        </button>
        <button onClick={onBackToLobby} className="btn btn-lg">
          Back to Lobby
        </button>
      </div>
    </div>
  );
}
