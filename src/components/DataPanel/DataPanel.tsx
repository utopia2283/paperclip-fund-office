'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useOfficeStore } from '@/stores/officeStore';
import type { KPI, Agent } from '@/stores/types';

export function DataPanel() {
  const { kpis, agents, selectedAgentId, isLoading, error } = useOfficeStore();

  const selectedAgent = agents.find((a) => a.id === selectedAgentId);

  const getStatusColor = (status: KPI['status']) => {
    switch (status) {
      case 'success': return 'var(--color-screen-glow)';
      case 'warning': return 'var(--color-gold)';
      case 'critical': return 'var(--color-warning)';
      default: return 'var(--color-accent-blue)';
    }
  };

  const getTrendIcon = (trend?: KPI['trend']) => {
    switch (trend) {
      case 'up': return '↑';
      case 'down': return '↓';
      default: return '→';
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        height: '100%',
        overflow: 'auto',
      }}
    >
      {/* Header */}
      <div
        style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: 10,
          color: 'var(--color-accent-blue)',
          textTransform: 'uppercase',
          letterSpacing: 2,
        }}
      >
        📊 即時狀態
      </div>

      {/* Error state */}
      {error && (
        <div
          style={{
            padding: 12,
            backgroundColor: 'rgba(255,107,107,0.1)',
            border: '1px solid var(--color-warning)',
            borderRadius: 4,
            fontFamily: 'var(--font-terminal)',
            fontSize: 14,
            color: 'var(--color-warning)',
          }}
        >
          ⚠️ {error}
        </div>
      )}

      {/* Loading state */}
      {isLoading && (
        <div
          style={{
            padding: 12,
            fontFamily: 'var(--font-terminal)',
            fontSize: 14,
            color: 'var(--color-accent-blue)',
          }}
        >
          <span className="animate-blink">●</span> 載入中...
        </div>
      )}

      {/* Selected Agent Detail */}
      <AnimatePresence>
        {selectedAgent && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              padding: 16,
              backgroundColor: 'var(--color-surface)',
              border: '2px solid var(--color-accent-blue)',
              borderRadius: 4,
              boxShadow: '0 0 15px rgba(79,195,247,0.3)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: 8,
                color: 'var(--color-accent-blue)',
                marginBottom: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: selectedAgent.color,
                  border: '1px solid #000',
                }}
              />
              {selectedAgent.name}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <InfoRow label="角色" value={selectedAgent.roleZh} />
              <InfoRow label="狀態" value={getStateLabel(selectedAgent.state)} />
              <InfoRow label="任務" value={selectedAgent.currentTask} />
              <InfoRow
                label="位置"
                value={`(${selectedAgent.position.x}, ${selectedAgent.position.y})`}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* KPI Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {kpis.map((kpi) => (
          <div
            key={kpi.module}
            style={{
              padding: 12,
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-bg-light)',
              borderRadius: 4,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 10,
                  fontFamily: 'var(--font-pixel)',
                  color: 'var(--color-accent-warm)',
                  marginBottom: 4,
                }}
              >
                {kpi.labelZh}
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontFamily: 'var(--font-terminal)',
                  color: '#e0e0e0',
                }}
              >
                {kpi.label}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div
                style={{
                  fontSize: 20,
                  fontFamily: 'var(--font-terminal)',
                  color: getStatusColor(kpi.status),
                  textShadow: `0 0 10px ${getStatusColor(kpi.status)}50`,
                }}
              >
                {kpi.value}
                {kpi.unit && (
                  <span style={{ fontSize: 10, marginLeft: 4 }}>{kpi.unit}</span>
                )}
              </div>
              {kpi.trend && (
                <div
                  style={{
                    fontSize: 12,
                    color:
                      kpi.trend === 'up'
                        ? 'var(--color-screen-glow)'
                        : kpi.trend === 'down'
                        ? 'var(--color-warning)'
                        : '#888',
                  }}
                >
                  {getTrendIcon(kpi.trend)}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Agent List */}
      <div
        style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: 8,
          color: 'var(--color-accent-warm)',
          marginTop: 8,
        }}
      >
        👥 團隊成員
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {agents.map((agent) => (
          <AgentRow key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 12,
        fontFamily: 'var(--font-terminal)',
      }}
    >
      <span style={{ color: '#888' }}>{label}</span>
      <span style={{ color: '#e0e0e0' }}>{value}</span>
    </div>
  );
}

function AgentRow({ agent }: { agent: Agent }) {
  const { selectAgent, selectedAgentId } = useOfficeStore();
  const isSelected = selectedAgentId === agent.id;

  const getStateLabel = (state: Agent['state']) => {
    switch (state) {
      case 'idle': return '閒置';
      case 'walking': return '移動中';
      case 'working': return '工作中';
      case 'thinking': return '思考中';
      default: return state;
    }
  };

  return (
    <div
      onClick={() => selectAgent(agent.id)}
      style={{
        padding: '6px 8px',
        backgroundColor: isSelected ? 'var(--color-bg-light)' : 'transparent',
        border: isSelected ? '1px solid var(--color-accent-blue)' : '1px solid transparent',
        borderRadius: 4,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        transition: 'all 0.2s',
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: agent.color,
          border: '1px solid #000',
        }}
      />
      <span
        style={{
          fontFamily: 'var(--font-terminal)',
          fontSize: 12,
          color: '#e0e0e0',
          flex: 1,
        }}
      >
        {agent.name}
      </span>
      <span
        style={{
          fontFamily: 'var(--font-terminal)',
          fontSize: 10,
          color:
            agent.state === 'working'
              ? 'var(--status-busy)'
              : agent.state === 'thinking'
              ? 'var(--color-gold)'
              : '#888',
        }}
      >
        {getStateLabel(agent.state)}
      </span>
    </div>
  );
}

function getStateLabel(state: Agent['state']) {
  switch (state) {
    case 'idle': return '閒置';
    case 'walking': return '移動中';
    case 'working': return '工作中';
    case 'thinking': return '思考中';
    default: return state;
  }
}