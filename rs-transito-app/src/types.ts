export interface Incident {
  id: number;
  type: 'acidente';
  severity: 'leve' | 'moderado' | 'grave';
  location: string;
  description: string;
  coordinates: [number, number];
  timestamp: Date;
  status: 'ativo' | 'resolvido';
  fatalities: number;
  injuries: number;
  road: string;
  km: number;
}

export interface RoadWork {
  id: number;
  type: 'obra';
  location: string;
  description: string;
  coordinates: [number, number];
  startDate: Date;
  endDate: Date;
  status: 'em_andamento' | 'concluida' | 'planejada';
  road: string;
  kmStart: number;
  kmEnd: number;
  impact: 'baixo' | 'moderado' | 'alto';
}
