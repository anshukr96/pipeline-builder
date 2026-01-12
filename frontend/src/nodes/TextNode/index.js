import { useEffect, useRef, useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from '../BaseNode';
import './styles.css';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [handles, setHandles] = useState([]);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  useEffect(() => {
    const variableRegex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const matches = new Set();
    let match;
    while ((match = variableRegex.exec(currText)) !== null) {
      matches.add(match[1]);
    }
    
    const variableHandles = Array.from(matches).map((variable, index, array) => {
        const top = ((index + 1) / (array.length + 1)) * 100;
        return {
            type: 'target',
            position: Position.Left,
            id: variable,
            style: { top: `${top}%` }
        };
    });

    setHandles([
        ...variableHandles,
        { type: 'source', position: Position.Right, id: 'output' }
    ]);
  }, [currText, id]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      label="Text"
      handles={handles}
    >
      <label>
        Text:
        <textarea 
          ref={textareaRef}
          value={currText} 
          onChange={handleTextChange} 
          className="nodrag"
        />
      </label>
    </BaseNode>
  );
}
