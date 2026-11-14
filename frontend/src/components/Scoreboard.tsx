import { avatarColors } from '../avatars';
import type { Player } from '../types';
import Avatar from './Avatar';

interface ScoreboardProps {
  players: Player[];
  describerId: string | undefined;
  isYou: (player: Player) => boolean;
}

export default function Scoreboard({ players, describerId, isYou }: ScoreboardProps) {
  return (
    <div className="card scoreboard-card">
      <div className="head">
        <h3 className="section-title section-title-xxs">Scoreboard</h3>
        <span className="soft-note">{players.length} players</span>
      </div>
      <div className="scoreboard-list">
        {players.map((player, index) => (
          <div key={player.connectionId || player.name} className={`score-row ${isYou(player) ? 'you' : ''} ${describerId === player.connectionId ? 'describer' : ''}`}>
            <span className="rank">#{index + 1}</span>
            <Avatar name={player.name} color={avatarColors[index % avatarColors.length]} size={32} />
            <div className="nm">
              {player.name}
              {describerId === player.connectionId && <span className="role">· describing</span>}
              {isYou(player) && <span className="role">· you</span>}
            </div>
            <span className="pts">{player.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
