import React from 'react';
import { RoadWork } from '../types';
import { Construction, Calendar, MapPin, AlertCircle } from 'lucide-react';

interface WorksPanelProps {
  roadWorks: RoadWork[];
}

const WorksPanel: React.FC<WorksPanelProps> = ({ roadWorks }) => {
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'baixo': return '#4caf50';
      case 'moderado': return '#ff9800';
      case 'alto': return '#f44336';
      default: return '#666';
    }
  };

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case 'baixo': return '🟢';
      case 'moderado': return '🟡';
      case 'alto': return '🔴';
      default: return '⚪';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'em_andamento': return '🚧';
      case 'concluida': return '✅';
      case 'planejada': return '📋';
      default: return '❓';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <div className="panel works-panel">
      <div className="panel-header">
        <Construction className="panel-icon" />
        <h2>Obras nas Estradas</h2>
        <span className="works-count">{roadWorks.length}</span>
      </div>
      
      <div className="panel-content">
        {roadWorks.length === 0 ? (
          <div className="no-data">
            <p>Nenhuma obra em andamento no momento</p>
          </div>
        ) : (
          roadWorks.map(work => (
            <div key={work.id} className="work-card" style={{ borderLeftColor: getImpactColor(work.impact) }}>
              <div className="work-header">
                <span className="impact-badge" style={{ backgroundColor: getImpactColor(work.impact) }}>
                  {getImpactIcon(work.impact)} Impacto {work.impact.toUpperCase()}
                </span>
                <span className="work-status">
                  {getStatusIcon(work.status)} {work.status.replace('_', ' ')}
                </span>
              </div>
              
              <div className="work-location">
                <MapPin size={16} />
                <span>{work.location}</span>
              </div>
              
              <p className="work-description">{work.description}</p>
              
              <div className="work-details">
                <div className="detail-item">
                  <span className="detail-label">Rodovia:</span>
                  <span className="detail-value">{work.road} - KM {work.kmStart} a {work.kmEnd}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Período:</span>
                  <span className="detail-value">
                    <Calendar size={14} />
                    {formatDate(work.startDate)} a {formatDate(work.endDate)}
                  </span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Impacto no Trânsito:</span>
                  <span className="detail-value">
                    <AlertCircle size={14} />
                    {work.impact === 'baixo' ? 'Baixo' : work.impact === 'moderado' ? 'Moderado' : 'Alto'}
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

export default WorksPanel;
