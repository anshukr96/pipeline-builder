import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from '../BaseNode';
import './styles.css';

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data.url || 'https://api.example.com');
  const [method, setMethod] = useState(data.method || 'GET');

  return (
    <BaseNode
      id={id}
      label="API Request"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-trigger` },
        { type: 'source', position: Position.Right, id: `${id}-success`, style: { top: '30%', background: '#4ade80' } },
        { type: 'source', position: Position.Right, id: `${id}-error`, style: { top: '70%', background: '#f87171' } }
      ]}
    >
      <label>
        Endpoint:
        <input 
          type="text" 
          value={url} 
          onChange={(e) => setUrl(e.target.value)} 
        />
      </label>
      <label>
        Method:
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option>GET</option>
          <option>POST</option>
          <option>PUT</option>
          <option>DELETE</option>
        </select>
      </label>
    </BaseNode>
  );
};
