import type { Message } from '../types';

export default function ChatMessage({ msg }: { msg: Message }) {
  if (msg.type === 'system') {
    return <div className="msg system">{msg.text}</div>;
  }

  const [who, ...bodyParts] = msg.text.includes(':') ? msg.text.split(':') : ['Guess', msg.text];
  return (
    <div className={`msg ${msg.type === 'emoji' ? 'correct' : ''}`}>
      <span className="sr-only">{msg.text}</span>
      <span className="who">{who}</span>
      <span className="body">{bodyParts.join(':').trim() || msg.text}</span>
    </div>
  );
}
