import React from 'react';
import { Car, Construction, AlertTriangle } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Car className="logo-icon" />
          <h1>RS Trânsito em Tempo Real</h1>
        </div>
        <div className="header-stats">
          <div className="stat">
            <AlertTriangle className="stat-icon accident" />
            <span>Acidentes Ativos</span>
          </div>
          <div className="stat">
            <Construction className="stat-icon works" />
            <span>Obras em Andamento</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
