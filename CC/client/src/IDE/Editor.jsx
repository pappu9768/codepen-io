import React, { useRef, useContext } from 'react'
import LanguageSelector from './LanguageSelector'
import { Editor as Ide } from '@monaco-editor/react';
import ApiContext from '../context/ApiContext';

const Editor = () => {

  const { codeValue, setCodeValue } = useContext(ApiContext);
  const editorRef = useRef();
  const handleMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
  }
  return (
    <>
      <div
        style={{
          height: "85vh",
          width: "50%",
          color: "#fff",
          background: "#1e1e1e",
          borderRadius: "10px",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ marginBottom: "12px" }}>
          <LanguageSelector />
        </div>

        <div style={{ flex: 1, borderRadius: "8px", overflow: "hidden" }}>
          <Ide
            language="javascript"
            theme="vs-dark"
            height="100%" 
            width="100%"
            value={codeValue}
            onChange={(value) => setCodeValue(value)}
            onMount={handleMount}
          />
        </div>
      </div>

    </>
  )
}

export default Editor
