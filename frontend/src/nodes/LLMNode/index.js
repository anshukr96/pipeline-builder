import { Position } from 'reactflow';
import { BaseNode } from '../BaseNode';
import './styles.css';

export const LLMNode = ({ id, data }) => {

  return (
    <BaseNode
      id={id}
      label="LLM"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-system`, style: { top: '33%' } },
        { type: 'target', position: Position.Left, id: `${id}-prompt`, style: { top: '66%' } },
        { type: 'source', position: Position.Right, id: `${id}-response` }
      ]}
    >
      <span>This is a LLM.</span>
    </BaseNode>
  );
}
