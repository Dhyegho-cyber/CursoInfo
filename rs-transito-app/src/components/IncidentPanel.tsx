import React from 'react';
import { Incident } from '../types';
import { AlertTriangle, Clock, MapPin, Users } from 'lucide-react';

interface IncidentPanelProps {
  incidents: Incident[];
}

const IncidentPanel: React.FC<IncidentPanelProps> = ({ incidents }) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'leve': return '#ffeb3b';
      case 'moderado': return '#ff9800';
      case 'grave': return '#f44336';
      default: return '#666';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'leve': return '⚠️';
      case 'moderado': return '🚨';
      case 'grave': return '🚨🚨';
      default: return '⚠️';
    }
  };

  return (
    <div className="panel incident-panel">
      <div className="panel-header">
        <AlertTriangle className="panel-icon" />
        <h2>Acidentes em Tempo Real</h2>
        <span className="incident-count">{incidents.length}</span>
      </div>
      
      <div className="panel-content">
        {incidents.length === 0 ? (
          <div className="no-data">
            <p>Nenhum acidente ativo no momento</p>
          </div>
        ) : (
          incidents.map(incident => (
            <div key={incident.id} className="incident-card" style={{ borderLeftColor: getSeverityColor(incident.severity) }}>
              <div className="incident-header">
                <span className="severity-badge" style={{ backgroundColor: getSeverityColor(incident.severity) }}>
                  {getSeverityIcon(incident.severity)} {incident.severity.toUpperCase()}
                </span>
                <span className="incident-time">
                  <Clock size={14} />
                  {incident.timestamp.toLocaleTimeString()}
                </span>
              </div>
              
              <div className="incident-location">
                <MapPin size={16} />
                <span>{incident.location}</span>
              </div>
              
              <p className="incident-description">{incident.description}</p>
              
              <div className="incident-details">
                <div className="detail-item">
                  <span className="detail-label">Rodovia:</span>
                  <span className="detail-value">{incident.road} - KM {incident.km}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Vítimas:</span>
                  <span className="detail-value">
                    <Users size={14} />
                    {incident.fatalities} fatais, {incident.injuries} feridos
                  </span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Status:</span>
                  <span className={`status-badge ${incident.status}`}>
                    {incident.status === 'ativo' ? '🟢 Ativo' : '🔴 Resolvido'}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default IncidentPanel;
