import React, { useEffect, useRef } from 'react';
import L from '../leaflet-config';
import 'leaflet/dist/leaflet.css';
import { Incident, RoadWork } from '../types';
import { AlertTriangle, Construction, MapPin } from 'lucide-react';

interface TrafficMapProps {
  incidents: Incident[];
  roadWorks: RoadWork[];
}

const TrafficMap: React.FC<TrafficMapProps> = ({ incidents, roadWorks }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Centralizar no RS
    const map = L.map(mapRef.current).setView([-29.6918, -53.8268], 8);
    mapInstanceRef.current = map;

    // Adicionar tile layer do OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Adicionar marcadores de acidentes
    incidents.forEach(incident => {
      const severityColors = {
        leve: '#ffeb3b',
        moderado: '#ff9800',
        grave: '#f44336'
      };

      const marker = L.marker(incident.coordinates, {
        icon: L.divIcon({
          className: 'custom-marker accident-marker',
          html: `<div style="background: ${severityColors[incident.severity]}; padding: 8px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L1 21h22L12 2zm0 3.17L19.83 19H4.17L12 5.17zM11 16h2v2h-2zm0-6h2v4h-2z"/>
            </svg>
          </div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        })
      }).addTo(map);

      const popup = L.popup({
        className: 'custom-popup'
      }).setContent(`
        <div class="incident-popup">
          <h3>🚨 Acidente ${incident.severity.toUpperCase()}</h3>
          <p><strong>Local:</strong> ${incident.location}</p>
          <p><strong>Descrição:</strong> ${incident.description}</p>
          <p><strong>Rodovia:</strong> ${incident.road} - KM ${incident.km}</p>
          <p><strong>Vítimas:</strong> ${incident.fatalities} fatais, ${incident.injuries} feridos</p>
          <p><strong>Horário:</strong> ${incident.timestamp.toLocaleTimeString()}</p>
        </div>
      `);

      marker.bindPopup(popup);
    });

    // Adicionar marcadores de obras
    roadWorks.forEach(work => {
      const impactColors = {
        baixo: '#4caf50',
        moderado: '#ff9800',
        alto: '#f44336'
      };

      const marker = L.marker(work.coordinates, {
        icon: L.divIcon({
          className: 'custom-marker works-marker',
          html: `<div style="background: ${impactColors[work.impact]}; padding: 8px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>
            </svg>
          </div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        })
      }).addTo(map);

      const popup = L.popup({
        className: 'custom-popup'
      }).setContent(`
        <div class="works-popup">
          <h3>🚧 Obra em Andamento</h3>
          <p><strong>Local:</strong> ${work.location}</p>
          <p><strong>Descrição:</strong> ${work.description}</p>
          <p><strong>Rodovia:</strong> ${work.road} - KM ${work.kmStart} a ${work.kmEnd}</p>
          <p><strong>Impacto:</strong> ${work.impact.toUpperCase()}</p>
          <p><strong>Início:</strong> ${work.startDate.toLocaleDateString()}</p>
          <p><strong>Previsão:</strong> ${work.endDate.toLocaleDateString()}</p>
        </div>
      `);

      marker.bindPopup(popup);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [incidents, roadWorks]);

  return (
    <div className="traffic-map">
      <div ref={mapRef} className="map-container" />
      <div className="map-legend">
        <div className="legend-item">
          <div className="legend-icon accident-leve"></div>
          <span>Acidente Leve</span>
        </div>
        <div className="legend-item">
          <div className="legend-icon accident-moderado"></div>
          <span>Acidente Moderado</span>
        </div>
        <div className="legend-item">
          <div className="legend-icon accident-grave"></div>
          <span>Acidente Grave</span>
        </div>
        <div className="legend-item">
          <div className="legend-icon works-baixo"></div>
          <span>Obra - Baixo Impacto</span>
        </div>
        <div className="legend-item">
          <div className="legend-icon works-moderado"></div>
          <span>Obra - Moderado Impacto</span>
        </div>
        <div className="legend-item">
          <div className="legend-icon works-alto"></div>
          <span>Obra - Alto Impacto</span>
        </div>
      </div>
    </div>
  );
};

export default TrafficMap;
