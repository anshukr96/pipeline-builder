import { Position } from 'reactflow';
import { BaseNode } from '../BaseNode';
import './styles.css';

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      label="Merge"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-input1`, style: { top: '30%' } },
        { type: 'target', position: Position.Left, id: `${id}-input2`, style: { top: '70%' } },
        { type: 'source', position: Position.Right, id: `${id}-output` }
      ]}
    >
      <div className="merge-node-description">Merges two input streams.</div>
    </BaseNode>
  );
};
