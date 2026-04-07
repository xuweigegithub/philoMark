import React, { useState } from 'react';
import { Excalidraw, serializeAsJSON, exportToBlob } from '@excalidraw/excalidraw';
import { Box, Button, AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import { Save as IconSave, Close as IconClose } from '@mui/icons-material';
import { useBridge } from '../bridge';

export interface DiagramEditorProps {
  initialData?: string; // Previously saved JSON string
  onClose?: () => void;
  title?: string;
}

const DiagramEditor: React.FC<DiagramEditorProps> = ({ 
  initialData, 
  onClose, 
  title = "架构图设计" 
}) => {
  const bridge = useBridge();
  const [excalidrawAPI, setExcalidrawAPI] = useState<any>(null);

  // Handle Save logic
  const handleSave = async () => {
    if (!excalidrawAPI) return;

    const elements = excalidrawAPI.getSceneElements();
    const appState = excalidrawAPI.getAppState();
    const files = excalidrawAPI.getFiles();

    // 1. Serialize to JSON (for subsequent editing)
    const json = serializeAsJSON(elements, appState, files, "local");

    // 2. Export preview (if needed, e.g. as base64)
    // For now we just invoke the bridge with the JSON data
    await bridge.invoke('saveDiagram', { 
      data: json,
    });
    
    console.log("Diagram saved");
  };

  return (
    <Box sx={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#fdfdfd', position: 'fixed', top: 0, left: 0, zIndex: 9999 }}>
      {/* Top Toolbar */}
      <AppBar position="static" color="inherit" elevation={1} sx={{ borderBottom: '1px solid #e0e0e0' }}>
        <Toolbar variant="dense" sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontSize: '16px', fontWeight: 600 }}>{title}</Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button 
                startIcon={<IconSave />} 
                onClick={handleSave} 
                variant="contained" 
                size="small"
                sx={{ borderRadius: '6px', textTransform: 'none' }}
            >
              保存
            </Button>
            <IconButton onClick={onClose} size="small">
              <IconClose />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Excalidraw Canvas */}
      <Box sx={{ flex: 1, position: 'relative' }}>
        <Excalidraw 
          excalidrawAPI={(api) => setExcalidrawAPI(api)}
          initialData={initialData ? JSON.parse(initialData) : undefined}
          langCode="zh-CN"
        />
      </Box>
    </Box>
  );
};

export default DiagramEditor;
