import { useBridge } from '../bridge';
import './WelcomeView.css';

const features = [
  { icon: '🤖', title: '项目助手', desc: '点击进入项目助手', action: 'openApp' },
  { icon: '📄', title: '需求文档', desc: '点击进入需求文档', action: 'openApp' },
  { icon: '🏗️', title: '架构设计', desc: '点击进入架构设计', action: 'openDiagram' },
  { icon: '⚙️', title: '后台管理', desc: '点击进入后台管理', action: 'openAdmin' },
];

export interface WelcomeViewProps {
  /** Platform display name shown in the subtitle, e.g. "VS Code" or "IntelliJ IDEA" */
  platformName?: string;
  /** Version string displayed in the badge */
  version?: string;
  /** Text for the keyboard shortcut hint in the footer. Set to null to hide. */
  shortcutHint?: string | null;
}

export default function WelcomeView({
  platformName,
  version = 'v0.0.1',
  shortcutHint,
}: WelcomeViewProps) {
  const bridge = useBridge();

  return (
    <>
      {/* Animated background */}
      <div className="nc-bg-gradient">
        <div className="nc-orb" />
        <div className="nc-orb" />
        <div className="nc-orb" />
      </div>

      <div className="nc-container">
        {/* Header */}
        <div className="nc-header">
          <div className="nc-logo-wrapper">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 5c-1.1-.4-2.3-.6-3.5-.6-1.7 0-3.6.5-4.5 1.6-.9-1.1-2.8-1.6-4.5-1.6C7.3 4.4 6.1 4.6 5 5c-.3.1-.5.4-.5.7v11.7c0 .5.5.8 1 .6.9-.3 1.9-.5 2.9-.5 1.7 0 3.6.5 4.5 1.6.9-1.1 2.8-1.6 4.5-1.6 1 0 2 .2 2.9.5.4.2.9-.1.9-.6V5.7c.2-.3-.1-.6-.2-.7zM11 17.5c-.9-.6-2.2-1-3.5-1-1 0-2 .2-2.9.5V6.2c.9-.3 1.9-.5 2.9-.5 1.3 0 2.6.4 3.5 1v10.8zm8-1.5c-.9-.3-1.9-.5-2.9-.5-1.3 0-2.6.4-3.5 1V6.7c.9-.6 2.2-1 3.5-1 1 0 2 .2 2.9.5V16z" />
              <circle cx="17" cy="4" r="3" fill="none" stroke="white" strokeWidth="1.5" />
              <path d="M16 4h2M17 3v2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <h1>PhiloMark</h1>
          <p>
            AI 驱动的协作式Markdown协作平台，让团队写作更高效、更智能
            {platformName && <span className="nc-platform-tag"> · {platformName}</span>}
          </p>
          <span className="nc-version-badge">{version} · Preview</span>
        </div>

        {/* Features */}
        <div className="nc-features">
          {features.map((feature) => (
            <div
              className="nc-feature-card"
              key={feature.title}
              style={{ cursor: 'pointer' }}
              onClick={() => bridge.invoke(feature.action)}
            >
              <div className="nc-feature-icon collab">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="nc-actions-section">
          <h2>快速开始</h2>
          <div className="nc-actions">
            <button className="nc-action-btn" onClick={() => bridge.invoke('newFile')}>
              <div className="nc-action-icon">📝</div>
              <div className="nc-action-text">
                <div className="nc-action-title">新建 Markdown 文件</div>
                <div className="nc-action-desc">创建一个空白的 Markdown 文件开始写作</div>
              </div>
              <span className="nc-action-arrow">→</span>
            </button>
            <button className="nc-action-btn" onClick={() => bridge.invoke('openDocs')}>
              <div className="nc-action-icon">📖</div>
              <div className="nc-action-text">
                <div className="nc-action-title">查看文档</div>
                <div className="nc-action-desc">了解插件的功能和使用方法</div>
              </div>
              <span className="nc-action-arrow">→</span>
            </button>
          </div>
        </div>

      </div>
    </>
  );
}
