'use client';

import { PixelOffice } from '@/components/PixelOffice/PixelOffice';
import { DataPanel } from '@/components/DataPanel/DataPanel';

export default function Home() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        backgroundColor: 'var(--color-bg-dark)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <header
        style={{
          padding: '12px 24px',
          backgroundColor: 'var(--color-bg-medium)',
          borderBottom: '3px solid #000',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 4px 0 rgba(0,0,0,0.3)',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: 12,
            color: 'var(--color-gold)',
            textShadow: '2px 2px 0 #000',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{ fontSize: 24 }}>🏢</span>
          PAPERCLIP FUND OFFICE
          <span
            style={{
              fontSize: 8,
              color: 'var(--color-accent-blue)',
              fontFamily: 'var(--font-terminal)',
            }}
          >
            AI-Powered Fund Management
          </span>
        </div>

        <div
          style={{
            fontFamily: 'var(--font-terminal)',
            fontSize: 14,
            color: 'var(--color-screen-glow)',
          }}
        >
          <span className="animate-pulse-glow">●</span> LIVE
        </div>
      </header>

      {/* Main Content */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          gap: 0,
          overflow: 'hidden',
          padding: 16,
        }}
      >
        {/* Office Canvas */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <PixelOffice width={700} height={500} />
        </div>

        {/* Data Panel */}
        <aside
          style={{
            width: 320,
            backgroundColor: 'var(--color-bg-medium)',
            border: '3px solid #000',
            borderRadius: 8,
            padding: 16,
            boxShadow: '6px 6px 0 #000',
            overflow: 'auto',
          }}
        >
          <DataPanel />
        </aside>
      </main>

      {/* Footer */}
      <footer
        style={{
          padding: '8px 24px',
          backgroundColor: 'var(--color-bg-medium)',
          borderTop: '2px solid #000',
          fontFamily: 'var(--font-terminal)',
          fontSize: 12,
          color: '#666',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>
          {new Date().toLocaleString('zh-TW', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
        <span>
          Paperclip Fund Office v0.1.0 | 5 AI Agents Active
        </span>
      </footer>
    </div>
  );
}