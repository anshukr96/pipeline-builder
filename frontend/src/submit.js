import { shallow } from 'zustand/shallow';
import { useStore } from './store';
import './styles/buttons.css';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);

    const handleSubmit = async () => {
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            alert(`Pipeline Analysis:\nNodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag}`);
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            alert('Error submitting pipeline. Ensure backend is running at http://localhost:8000');
        }
    };

    return (
        <div className="submit-button-container">
            <button 
                type="submit" 
                onClick={handleSubmit}
                className="submit-button"
            >
                Submit
            </button>
        </div>
    );
}
