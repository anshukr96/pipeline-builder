import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from '../BaseNode';
import './styles.css';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data.condition || '');

  return (
    <BaseNode
      id={id}
      label="Filter"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-input` },
        { type: 'source', position: Position.Right, id: `${id}-true`, style: { top: '30%' } },
        { type: 'source', position: Position.Right, id: `${id}-false`, style: { top: '70%', background: '#f87171' } }
      ]}
    >
      <label>
        Condition (Regex):
        <input 
          type="text" 
          value={condition} 
          onChange={(e) => setCondition(e.target.value)} 
          placeholder="e.g. ^[0-9]*$"
        />
      </label>
      <div className="filter-node-info">Top: True, Bottom: False</div>
    </BaseNode>
  );
};
