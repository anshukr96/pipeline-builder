import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from '../BaseNode';
import './styles.css';

export const TransformNode = ({ id, data }) => {
  const [transformType, setTransformType] = useState(data.transformType || 'UpperCase');

  return (
    <BaseNode
      id={id}
      label="Transform"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-input` },
        { type: 'source', position: Position.Right, id: `${id}-output` }
      ]}
    >
      <label>
        Transformation:
        <select value={transformType} onChange={(e) => setTransformType(e.target.value)}>
          <option value="UpperCase">Upper Case</option>
          <option value="LowerCase">Lower Case</option>
          <option value="Trim">Trim</option>
        </select>
      </label>
    </BaseNode>
  );
};
