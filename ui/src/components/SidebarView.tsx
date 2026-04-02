import { useBridge } from '../bridge';
import './SidebarView.css';

export interface SidebarViewProps {
  /** Platform display string shown in the status bar */
  platformName?: string;
}

export default function SidebarView({ platformName }: SidebarViewProps) {
  const bridge = useBridge();

  return (
    <div className="nc-sidebar-container">
      <div className="nc-sidebar-header">
        <h1>帮你写</h1>
        <p>协同 Markdown 编辑器</p>
      </div>

      <div className="nc-sidebar-section">
        <h3>快速操作</h3>
        <button className="nc-sidebar-btn" onClick={() => bridge.invoke('newFile')}>
          <span className="nc-sidebar-btn-icon">📄</span> 新建文件
        </button>
        <button className="nc-sidebar-btn" onClick={() => bridge.invoke('openDocs')}>
          <span className="nc-sidebar-btn-icon">📚</span> 查看文档
        </button>
      </div>

      <div className="nc-sidebar-section">
        <h3>最近文件</h3>
        <div className="nc-sidebar-empty">暂无最近文件</div>
      </div>

      <div className="nc-sidebar-status">
        ✨ 插件已就绪{platformName ? ` (${platformName})` : ''}
      </div>
    </div>
  );
}
