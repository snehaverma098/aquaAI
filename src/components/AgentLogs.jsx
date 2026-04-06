import React from 'react';
import './AgentLogs.css';

export default function AgentLogs({ logs }) {
  return (
    <div className="agent-logs-container glass-panel">
      <h3>Agent Activity</h3>
      <div className="logs-scroller">
        {logs.length === 0 && <p className="text-muted">Waiting for agents to start...</p>}
        {logs.map((log, index) => (
          <div key={index} className={`log-entry ${log.status}`}>
            <span className="log-agent">[{log.agent}]</span>
            <span className="log-message">{log.message}</span>
            {log.status === 'processing' && <span className="loading-dots"></span>}
          </div>
        ))}
      </div>
    </div>
  );
}
