import type { Agent } from '@/stores/types';

interface PixelCharacterProps {
  agent: Agent;
  onClick?: () => void;
  isSelected?: boolean;
}

// Simple pixel character renderer using CSS/divs
// In production, you'd use sprite sheets with PixiJS
export function PixelCharacter({ agent, onClick, isSelected }: PixelCharacterProps) {
  const getEmotionEmoji = (emotion: Agent['emotion']) => {
    switch (emotion) {
      case 'thinking': return '💭';
      case 'happy': return '✨';
      case 'alert': return '⚠️';
      default: return '';
    }
  };

  const getStateIndicator = (state: Agent['state']) => {
    switch (state) {
      case 'walking': return '🚶';
      case 'working': return '💻';
      case 'thinking': return '🤔';
      default: return '🧍';
    }
  };

  const getStatusColor = (state: Agent['state']) => {
    switch (state) {
      case 'working': return 'var(--status-busy)';
      case 'idle': return 'var(--status-idle)';
      case 'thinking': return 'var(--color-gold)';
      default: return 'var(--status-idle)';
    }
  };

  return (
    <div
      onClick={onClick}
      style={{
        position: 'absolute',
        left: agent.position.x,
        top: agent.position.y,
        transform: 'translate(-50%, -100%)',
        cursor: 'pointer',
        zIndex: isSelected ? 100 : 10,
        transition: 'left 0.5s ease-out, top 0.5s ease-out',
      }}
    >
      {/* Character body - simple pixel representation */}
      <div
        style={{
          width: 32,
          height: 40,
          backgroundColor: agent.color,
          borderRadius: 4,
          border: '2px solid #000',
          boxShadow: isSelected
            ? `0 0 20px ${agent.color}, 4px 4px 0 #000`
            : '4px 4px 0 #000',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Face area */}
        <div
          style={{
            fontSize: 16,
            lineHeight: 1,
          }}
        >
          {getStateIndicator(agent.state)}
        </div>

        {/* Name tag */}
        <div
          style={{
            fontSize: 6,
            fontFamily: 'var(--font-pixel)',
            color: '#fff',
            textAlign: 'center',
            marginTop: 2,
            textShadow: '1px 1px 0 #000',
            whiteSpace: 'nowrap',
          }}
        >
          {agent.name}
        </div>

        {/* Status indicator */}
        <div
          style={{
            position: 'absolute',
            top: -8,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: getStatusColor(agent.state),
            border: '1px solid #000',
            animation: agent.state === 'working' ? 'pulse-glow 2s infinite' : 'none',
          }}
        />

        {/* Emotion bubble */}
        {agent.emotion !== 'neutral' && (
          <div
            style={{
              position: 'absolute',
              top: -24,
              right: -16,
              fontSize: 14,
              animation: 'float 3s ease-in-out infinite',
            }}
          >
            {getEmotionEmoji(agent.emotion)}
          </div>
        )}
      </div>

      {/* Task label */}
      {agent.currentTask && (
        <div
          style={{
            position: 'absolute',
            top: -40,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'var(--color-bg-dark)',
            border: '1px solid #000',
            padding: '2px 6px',
            fontSize: 10,
            fontFamily: 'var(--font-terminal)',
            color: 'var(--color-accent-blue)',
            whiteSpace: 'nowrap',
            borderRadius: 2,
          }}
        >
          {agent.currentTask}
        </div>
      )}
    </div>
  );
}