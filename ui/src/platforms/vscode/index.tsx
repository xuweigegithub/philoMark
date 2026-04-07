import { createRoot } from 'react-dom/client';
import { BridgeContext } from '../../bridge';
import { VsCodeBridge } from './vscode-bridge';
import WelcomeView from '../../components/WelcomeView';
import AdminView from '../../components/AdminView';
import AppView from '../../components/AppView';
import '../../styles/global.css';

const bridge = new VsCodeBridge();

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  const view = container.dataset.view || 'welcome';
  
  let content = <WelcomeView platformName="VS Code" />;
  if (view === 'admin') {
    content = <AdminView platformName="VS Code" />;
  } else if (view === 'app') {
    const initialPath = container.dataset.path;
    content = <AppView platformName="VS Code" initialPath={initialPath} />;
  }

  root.render(
    <BridgeContext.Provider value={bridge}>
      {content}
    </BridgeContext.Provider>
  );
}
