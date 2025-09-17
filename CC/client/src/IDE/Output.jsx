import React, { useState, useContext } from 'react'
import { Api } from './Api'
import ApiContext from '../context/ApiContext';
import { useNavigate } from 'react-router-dom';
const Output = () => {

  const naviagte = useNavigate()
  const { selectedlang, selectedver, codeValue } = useContext(ApiContext);

  const [outputValue, setOutputValue] = useState('');
  const handleOutput = async () => {
    try {
      const response = await Api(selectedlang, selectedver, codeValue);   // wait for API result
      const { run } = response;
      if (run.code == 0) {
        setOutputValue(run.stdout);
      } else if (run.code == 1) {
        setOutputValue(run.stderr);
      }
    } catch (error) {
      console.error("Error fetching API:", error);
      setOutputValue("Something went wrong!");
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('Tokens');
    naviagte('/login')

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
          gap: "16px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.3)", 
        }}
      >
        {/* Button Row */}
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            style={{
              padding: "10px 18px",
              borderRadius: "6px",
              border: "none",
              background: "#4CAF50",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onClick={handleOutput}
          >
            Run Code
          </button>

          <button
            style={{
              padding: "10px 18px",
              borderRadius: "6px",
              border: "none",
              background: "#f44336",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

        {/* Output Box */}
        <div
          style={{
            flex: 1,
            borderRadius: "8px",
            background: "#252526",
            padding: "16px",
            fontFamily: "monospace",
            fontSize: "14px",
            overflowY: "auto",
            whiteSpace: "pre-wrap",
            lineHeight: "1.5",
          }}
        >
          {outputValue || "Output will appear here..."}
        </div>
      </div>

    </>
  )
}

export default Output
