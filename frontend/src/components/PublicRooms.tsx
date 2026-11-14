import { getInitials } from '../avatars';
import type { Game } from '../types';

interface PublicRoomsProps {
  games: Game[];
  disabled: boolean;
  onJoin: (gameId: string) => void;
}

export default function PublicRooms({ games, disabled, onJoin }: PublicRoomsProps) {
  return (
    <div className="card public-card">
      <div className="public-card-header">
        <div>
          <p className="eyebrow eyebrow-flush">Browse</p>
          <h3 className="section-title section-title-sm">Public rooms</h3>
        </div>
        <div className="meta">
          <span className="live-indicator">Live</span>
          <span>{games.length} open</span>
        </div>
      </div>
      {games.length > 0 ? (
        <div className="games-list">
          {games.map((publicGame) => (
            <button
              type="button"
              key={publicGame.gameId}
              className="game-row"
              onClick={() => onJoin(publicGame.gameId)}
              disabled={disabled}
            >
              <div className="game-avatar">🎭</div>
              <div className="game-meta">
                <div className="id">#{publicGame.gameId}</div>
                <div className="title">{publicGame.players[0]?.name || 'Open room'}</div>
              </div>
              <div className="player-stack">
                {publicGame.players.slice(0, 3).map((player) => (
                  <div key={player.connectionId || player.name} className="pip" title={player.name}>
                    {getInitials(player.name).slice(0, 1)}
                  </div>
                ))}
                <span className="more">{publicGame.players.length}</span>
              </div>
              <span className={`status-tag ${publicGame.gameState === 'WAITING' ? 'waiting' : 'playing'}`}>
                {publicGame.gameState === 'WAITING' ? 'Waiting' : 'Playing'}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-mark">🎯</div>
          <h4>No public rooms</h4>
          <p>Create a public game to get started.</p>
        </div>
      )}
    </div>
  );
}
