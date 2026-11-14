import type { FormEvent, RefObject } from 'react';
import type { Message } from '../types';
import ChatMessage from './ChatMessage';

interface ChatPanelProps {
  messages: Message[];
  streamRef: RefObject<HTMLDivElement | null>;
  canGuess: boolean;
  guess: string;
  onGuessChange: (guess: string) => void;
  onSubmit: (e: FormEvent) => void;
}

export default function ChatPanel({ messages, streamRef, canGuess, guess, onGuessChange, onSubmit }: ChatPanelProps) {
  return (
    <div className="card chat-card">
      <div className="head">
        <h3 className="section-title section-title-xxs">Guesses</h3>
        <span className="soft-note">Live</span>
      </div>
      <div className="chat-stream" ref={streamRef}>
        {messages.map((msg, index) => <ChatMessage key={index} msg={msg} />)}
      </div>
      {canGuess && (
        <form onSubmit={onSubmit} className="chat-form">
          <input
            type="text"
            value={guess}
            onChange={(e) => onGuessChange(e.target.value)}
            placeholder="Type your guess..."
            className="input"
            maxLength={50}
          />
          <button type="submit" disabled={!guess} className="btn btn-primary">
            Guess
          </button>
        </form>
      )}
    </div>
  );
}
