import React, { useEffect, useState } from 'react';
import { MemoryRouter, Route, Routes, useParams, useNavigate, useLocation } from 'react-router-dom';
import { useBridge } from '../bridge';
import '../styles/global.css';

// Import from the Next.js app project
import { NodeListItem } from '@/assets/type';
import { lightTheme } from '@/theme';
import Chat from '@/views/chat';
import Home from '@/views/home';
import Doc from '@/views/node';
import { Box, CssBaseline } from '@mui/material';
import { ThemeProvider } from 'ct-mui';
import KBProvider from '@/provider/kb-provider';
import DiagramEditor from './DiagramEditor';

export interface AppViewProps {
  platformName?: string;
  initialPath?: string;
}

const DocWrapper = () => {
  const { id } = useParams<{ id: string }>();
  const [nodeList, setNodeList] = useState<NodeListItem[]>([]);
  
  // Here we would ideally fetch the node list like the Next.js Server Component does.
  // For now, we pass an empty array or fetch it.
  return <Doc nodeList={nodeList} />;
};

const AppController = ({ initialPath }: { initialPath?: string }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (initialPath && location.pathname === '/') {
      navigate(initialPath, { replace: true });
    }
  }, [initialPath, navigate, location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/node/:id" element={<DocWrapper />} />
      <Route path="/diagram/edit" element={<DiagramEditor onClose={() => navigate('/')} />} />
    </Routes>
  );
};

const AppView: React.FC<AppViewProps> = ({ platformName = 'Unknown', initialPath }) => {
  const bridge = useBridge();

  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      <KBProvider kbDetail={undefined} kb_id={undefined}>
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
          <MemoryRouter>
            <AppController initialPath={initialPath} />
          </MemoryRouter>
        </Box>
      </KBProvider>
    </ThemeProvider>
  );
};

export default AppView;
