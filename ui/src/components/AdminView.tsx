import React from 'react';
import { useBridge } from '../bridge';
import '../styles/global.css';

export interface AdminViewProps {
  platformName?: string;
}

const AdminView: React.FC<AdminViewProps> = ({ platformName = 'Unknown' }) => {
  const bridge = useBridge();

  return (
    <div className="container">
      <header className="header">
        <div className="logo-container">
          <div className="logo-placeholder">PM</div>
          <h1>PhiloMark - 管理后台</h1>
        </div>
      </header>
      
      <main className="content">
        <div className="card">
          <h2>系统设置</h2>
          <p>当前运行平台: <strong>{platformName}</strong></p>
          <div className="actions">
            <button 
              className="button button-primary"
              onClick={() => bridge.invoke('openDocs', {})}
            >
              配置文档
            </button>
            <button 
              className="button button-secondary"
              onClick={() => bridge.invoke('newFile', {})}
            >
              新建系统日志
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminView;
