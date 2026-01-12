import { Handle } from 'reactflow';
import './styles.css';

export const BaseNode = ({ id, label, children, handles = [], style = {} }) => {
  return (
    <div className="base-node" style={style}>
        {handles.map((handle) => (
            <Handle
                key={handle.id}
                type={handle.type}
                position={handle.position}
                id={handle.id}
                style={handle.style}
                className="base-node-handle"
                isConnectable={handle.isConnectable}
            />
        ))}
        <div className="base-node-header">
            <span>{label}</span>
        </div>
        <div className="base-node-body">
            {children}
        </div>
    </div>
  );
};
