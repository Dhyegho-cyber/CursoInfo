import React, { useState, useEffect } from 'react';
import './App.css';
import TrafficMap from './components/TrafficMap';
import IncidentPanel from './components/IncidentPanel';
import WorksPanel from './components/WorksPanel';
import Header from './components/Header';
import { Incident, RoadWork } from './types';

function App() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [roadWorks, setRoadWorks] = useState<RoadWork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      const mockIncidents: Incident[] = [
        {
          id: 1,
          type: 'acidente',
          severity: 'grave',
          location: 'BR-116, km 250, Gravataí',
          description: 'Colisão múltipla envolvendo 3 veículos',
          coordinates: [-29.9448, -50.9922],
          timestamp: new Date(),
          status: 'ativo',
          fatalities: 0,
          injuries: 2,
          road: 'BR-116',
          km: 250
        },
        {
          id: 2,
          type: 'acidente',
          severity: 'moderado',
          location: 'RS-030, km 45, Cachoeirinha',
          description: 'Capotamento de caminhão',
          coordinates: [-29.9508, -51.0938],
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          status: 'ativo',
          fatalities: 0,
          injuries: 1,
          road: 'RS-030',
          km: 45
        },
        {
          id: 3,
          type: 'acidente',
          severity: 'leve',
          location: 'BR-290, km 120, Porto Alegre',
          description: 'Colisão traseira',
          coordinates: [-30.0346, -51.2177],
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          status: 'ativo',
          fatalities: 0,
          injuries: 0,
          road: 'BR-290',
          km: 120
        }
      ];

      const mockRoadWorks: RoadWork[] = [
        {
          id: 1,
          type: 'obra',
          location: 'BR-116, km 200-220, Cachoeirinha',
          description: 'Recapeamento da pista',
          coordinates: [-29.9508, -51.0938],
          startDate: new Date('2024-01-15'),
          endDate: new Date('2024-03-15'),
          status: 'em_andamento',
          road: 'BR-116',
          kmStart: 200,
          kmEnd: 220,
          impact: 'moderado'
        },
        {
          id: 2,
          type: 'obra',
          location: 'RS-030, km 30-40, Gravataí',
          description: 'Construção de viaduto',
          coordinates: [-29.9448, -50.9922],
          startDate: new Date('2024-02-01'),
          endDate: new Date('2024-08-01'),
          status: 'em_andamento',
          road: 'RS-030',
          kmStart: 30,
          kmEnd: 40,
          impact: 'alto'
        }
      ];

      setIncidents(mockIncidents);
      setRoadWorks(mockRoadWorks);
      setLoading(false);
    };

    fetchData();
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <Header />
      <div className="main-container">
        <div className="sidebar">
          <IncidentPanel incidents={incidents} />
          <WorksPanel roadWorks={roadWorks} />
        </div>
        <div className="map-container">
          <TrafficMap incidents={incidents} roadWorks={roadWorks} />
        </div>
      </div>
    </div>
  );
}

export default App;
