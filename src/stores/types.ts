export interface Agent {
  id: string;
  name: string;
  role: string;
  roleZh: string;
  position: { x: number; y: number };
  targetPosition: { x: number; y: number };
  state: 'idle' | 'walking' | 'working' | 'thinking';
  currentTask: string;
  emotion: 'neutral' | 'thinking' | 'happy' | 'alert';
  workstationId: string;
  color: string;
}

export interface WorkStation {
  id: string;
  name: string;
  type: 'analysis' | 'selection' | 'strategy' | 'notification' | 'backtesting';
  position: { x: number; y: number };
  status: 'empty' | 'occupied' | 'busy' | 'completed';
  currentAgentId: string | null;
  data: {
    progress?: number;
    confidence?: number;
    pending?: number;
    lastUpdate?: Date;
  };
}

export interface KPI {
  module: string;
  label: string;
  labelZh: string;
  value: number | string;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  status: 'normal' | 'warning' | 'critical' | 'success';
  lastUpdate: Date;
}

export interface OfficeState {
  agents: Agent[];
  stations: WorkStation[];
  kpis: KPI[];
  isLoading: boolean;
  error: string | null;
  selectedAgentId: string | null;
  selectedStationId: string | null;
}