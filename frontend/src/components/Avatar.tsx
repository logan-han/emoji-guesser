import { getInitials } from '../avatars';

interface AvatarProps {
  name: string;
  color: string;
  size: number;
}

export default function Avatar({ name, color, size }: AvatarProps) {
  return (
    <div className="av" style={{ width: size, height: size, background: color, fontSize: size * 0.4 }}>
      {getInitials(name)}
    </div>
  );
}
