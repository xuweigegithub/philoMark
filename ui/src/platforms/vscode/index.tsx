import { createRoot } from 'react-dom/client';
import { BridgeContext } from '../../bridge';
import { VsCodeBridge } from './vscode-bridge';
import WelcomeView from '../../components/WelcomeView';
import '../../styles/global.css';

const bridge = new VsCodeBridge();

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <BridgeContext.Provider value={bridge}>
      <WelcomeView />
    </BridgeContext.Provider>
  );
}
