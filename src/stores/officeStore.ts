import { create } from 'zustand';
import type { Agent, WorkStation, KPI, OfficeState } from './types';

// Mock data - 整合 paperclip.ing API
const INITIAL_AGENTS: Agent[] = [
  {
    id: 'analyzer',
    name: 'Analyzer',
    role: 'Market Analyst',
    roleZh: '市場分析師',
    position: { x: 100, y: 200 },
    targetPosition: { x: 100, y: 200 },
    state: 'working',
    currentTask: '分析市場數據',
    emotion: 'thinking',
    workstationId: 'station-analysis',
    color: '#4fc3f7',
  },
  {
    id: 'selector',
    name: 'Selector',
    role: 'Stock Selector',
    roleZh: '暗黑選股師',
    position: { x: 200, y: 300 },
    targetPosition: { x: 200, y: 300 },
    state: 'working',
    currentTask: '篩選潛力股',
    emotion: 'neutral',
    workstationId: 'station-selection',
    color: '#ffab40',
  },
  {
    id: 'strategist',
    name: 'Strategist',
    role: 'Decision Strategist',
    roleZh: '決策顧問',
    position: { x: 350, y: 250 },
    targetPosition: { x: 350, y: 250 },
    state: 'thinking',
    currentTask: '制定策略',
    emotion: 'thinking',
    workstationId: 'station-strategy',
    color: '#ffd93d',
  },
  {
    id: 'notifier',
    name: 'Notifier',
    role: 'Client Notifier',
    roleZh: '客戶服務',
    position: { x: 500, y: 200 },
    targetPosition: { x: 500, y: 200 },
    state: 'working',
    currentTask: '發送報告',
    emotion: 'happy',
    workstationId: 'station-notification',
    color: '#4ade80',
  },
  {
    id: 'backtester',
    name: 'Backtester',
    role: 'Backtest Engineer',
    roleZh: '回測工程師',
    position: { x: 150, y: 400 },
    targetPosition: { x: 150, y: 400 },
    state: 'working',
    currentTask: '回測策略',
    emotion: 'neutral',
    workstationId: 'station-backtesting',
    color: '#ff6b6b',
  },
];

const INITIAL_STATIONS: WorkStation[] = [
  {
    id: 'station-analysis',
    name: '分析區',
    type: 'analysis',
    position: { x: 80, y: 180 },
    status: 'busy',
    currentAgentId: 'analyzer',
    data: { progress: 75, lastUpdate: new Date() },
  },
  {
    id: 'station-selection',
    name: '選股區',
    type: 'selection',
    position: { x: 180, y: 280 },
    status: 'occupied',
    currentAgentId: 'selector',
    data: { confidence: 87, pending: 3, lastUpdate: new Date() },
  },
  {
    id: 'station-strategy',
    name: '會議區',
    type: 'strategy',
    position: { x: 330, y: 230 },
    status: 'occupied',
    currentAgentId: 'strategist',
    data: { pending: 2, lastUpdate: new Date() },
  },
  {
    id: 'station-notification',
    name: '郵件區',
    type: 'notification',
    position: { x: 480, y: 180 },
    status: 'busy',
    currentAgentId: 'notifier',
    data: { pending: 12, lastUpdate: new Date() },
  },
  {
    id: 'station-backtesting',
    name: '實驗室',
    type: 'backtesting',
    position: { x: 130, y: 380 },
    status: 'occupied',
    currentAgentId: 'backtester',
    data: { progress: 45, lastUpdate: new Date() },
  },
];

const INITIAL_KPIS: KPI[] = [
  {
    module: 'analysis',
    label: 'Analysis Status',
    labelZh: '分析狀態',
    value: 'Running',
    status: 'success',
    lastUpdate: new Date(),
  },
  {
    module: 'selection',
    label: 'Opportunities Found',
    labelZh: '發現機會',
    value: 3,
    unit: 'stocks',
    trend: 'up',
    status: 'success',
    lastUpdate: new Date(),
  },
  {
    module: 'strategy',
    label: 'Pending Decisions',
    labelZh: '待決策',
    value: 2,
    unit: 'cases',
    status: 'warning',
    lastUpdate: new Date(),
  },
  {
    module: 'notification',
    label: 'Reports Sent',
    labelZh: '已發送報告',
    value: 12,
    unit: 'reports',
    trend: 'up',
    status: 'success',
    lastUpdate: new Date(),
  },
  {
    module: 'backtesting',
    label: 'Win Rate',
    labelZh: '勝率',
    value: '67.3%',
    trend: 'stable',
    status: 'success',
    lastUpdate: new Date(),
  },
  {
    module: 'backtesting-sharpe',
    label: 'Sharpe Ratio',
    labelZh: '夏普比率',
    value: 1.42,
    trend: 'up',
    status: 'success',
    lastUpdate: new Date(),
  },
];

interface OfficeStore extends OfficeState {
  setAgents: (agents: Agent[]) => void;
  setStations: (stations: WorkStation[]) => void;
  setKPIs: (kpis: KPI[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  selectAgent: (id: string | null) => void;
  selectStation: (id: string | null) => void;
  updateAgentPosition: (id: string, position: { x: number; y: number }) => void;
  updateAgentState: (id: string, state: Agent['state'], task?: string) => void;
  updateStationStatus: (id: string, status: WorkStation['status'], data?: Partial<WorkStation['data']>) => void;
}

export const useOfficeStore = create<OfficeStore>((set) => ({
  agents: INITIAL_AGENTS,
  stations: INITIAL_STATIONS,
  kpis: INITIAL_KPIS,
  isLoading: false,
  error: null,
  selectedAgentId: null,
  selectedStationId: null,

  setAgents: (agents) => set({ agents }),
  setStations: (stations) => set({ stations }),
  setKPIs: (kpis) => set({ kpis }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  selectAgent: (id) => set({ selectedAgentId: id, selectedStationId: null }),
  selectStation: (id) => set({ selectedStationId: id, selectedAgentId: null }),

  updateAgentPosition: (id, position) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id ? { ...a, position } : a
      ),
    })),

  updateAgentState: (id, newState, task) =>
    set((state) => ({
      agents: state.agents.map((a) =>
        a.id === id
          ? { ...a, state: newState, currentTask: task ?? a.currentTask }
          : a
      ),
    })),

  updateStationStatus: (id, status, data) =>
    set((state) => ({
      stations: state.stations.map((s) =>
        s.id === id
          ? { ...s, status, data: { ...s.data, ...data }, currentAgentId: status === 'empty' ? null : s.currentAgentId }
          : s
      ),
    })),
}));