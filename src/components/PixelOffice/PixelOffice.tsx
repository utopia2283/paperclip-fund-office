'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useOfficeStore } from '@/stores/officeStore';
import { PixelCharacter } from '@/components/PixelCharacter/PixelCharacter';
import type { WorkStation } from '@/stores/types';

interface PixelOfficeProps {
  width?: number;
  height?: number;
}

export function PixelOffice({ width = 800, height = 600 }: PixelOfficeProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const { agents, stations, selectAgent, selectedAgentId } = useOfficeStore();

  // Draw office background
  const drawBackground = useCallback(() => {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'var(--color-bg-medium)',
          overflow: 'hidden',
        }}
      >
        {/* Floor grid pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
          }}
        />

        {/* Ambient glow spots */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: 200,
            height: 200,
            background: 'radial-gradient(circle, rgba(0,255,136,0.1) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '60%',
            right: '15%',
            width: 150,
            height: 150,
            background: 'radial-gradient(circle, rgba(79,195,247,0.1) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
      </div>
    );
  }, []);

  const renderStation = (station: WorkStation) => {
    const getStationIcon = (type: WorkStation['type']) => {
      switch (type) {
        case 'analysis': return '📊';
        case 'selection': return '📋';
        case 'strategy': return '🎯';
        case 'notification': return '📬';
        case 'backtesting': return '🔬';
        default: return '🖥️';
      }
    };

    const getStatusColor = (status: WorkStation['status']) => {
      switch (status) {
        case 'busy': return 'var(--status-busy)';
        case 'occupied': return 'var(--color-gold)';
        case 'completed': return 'var(--status-complete)';
        default: return 'var(--status-idle)';
      }
    };

    return (
      <div
        key={station.id}
        style={{
          position: 'absolute',
          left: station.position.x,
          top: station.position.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* Desk/Workstation */}
        <div
          style={{
            width: 60,
            height: 40,
            backgroundColor: 'var(--color-bg-light)',
            border: '2px solid #000',
            borderRadius: 4,
            boxShadow: '4px 4px 0 #000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 24,
            position: 'relative',
          }}
        >
          {getStationIcon(station.type)}

          {/* Status light */}
          <div
            style={{
              position: 'absolute',
              top: -6,
              right: -6,
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: getStatusColor(station.status),
              border: '1px solid #000',
              boxShadow: station.status === 'busy' ? `0 0 10px ${getStatusColor(station.status)}` : 'none',
            }}
          />

          {/* Station name */}
          <div
            style={{
              position: 'absolute',
              bottom: -20,
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: 10,
              fontFamily: 'var(--font-pixel)',
              color: 'var(--color-accent-blue)',
              whiteSpace: 'nowrap',
            }}
          >
            {station.name}
          </div>
        </div>

        {/* Data display when occupied */}
        {station.currentAgentId && station.data && (
          <div
            style={{
              position: 'absolute',
              top: -50,
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: 'var(--color-bg-dark)',
              border: '1px solid var(--color-accent-blue)',
              padding: '2px 6px',
              borderRadius: 2,
              fontSize: 10,
              fontFamily: 'var(--font-terminal)',
              color: 'var(--color-screen-glow)',
              whiteSpace: 'nowrap',
            }}
          >
            {station.data.confidence !== undefined && `信心: ${station.data.confidence}%`}
            {station.data.progress !== undefined && `進度: ${station.data.progress}%`}
            {station.data.pending !== undefined && `待處理: ${station.data.pending}`}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={canvasRef}
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        borderRadius: 8,
        border: '3px solid #000',
        boxShadow: '0 0 30px rgba(0,0,0,0.5)',
      }}
    >
      {drawBackground()}

      {/* Render workstations */}
      {stations.map(renderStation)}

      {/* Render agents */}
      {agents.map((agent) => (
        <PixelCharacter
          key={agent.id}
          agent={agent}
          onClick={() => selectAgent(agent.id)}
          isSelected={selectedAgentId === agent.id}
        />
      ))}

      {/* Data wall decoration */}
      <div
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          display: 'flex',
          gap: 10,
        }}
      >
        {['📈', '📉', '💹', '🎯'].map((emoji, i) => (
          <div
            key={i}
            style={{
              fontSize: 28,
              padding: 8,
              backgroundColor: 'var(--color-bg-light)',
              borderRadius: 4,
              border: '2px solid #000',
              boxShadow: '2px 2px 0 #000',
            }}
          >
            {emoji}
          </div>
        ))}
      </div>

      {/* Office decoration */}
      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          fontSize: 32,
          color: 'var(--color-gold)',
          textShadow: '2px 2px 0 #000',
          fontFamily: 'var(--font-pixel)',
        }}
      >
        🏢 PAPERCLIP FUND
      </div>
    </div>
  );
}