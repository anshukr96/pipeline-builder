import { useState } from 'react';
import { BaseNode } from '../BaseNode';
import './styles.css';

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data.note || '');

  return (
    <BaseNode
      id={id}
      label="Note"
      handles={[]}
      style={{ background: '#fef3c7', color: '#1f2937', border: 'none' }}
    >
      <textarea 
        value={note} 
        onChange={(e) => setNote(e.target.value)}
        placeholder="Add your notes here..."
        className="nodrag note-textarea"
      />
    </BaseNode>
  );
};
