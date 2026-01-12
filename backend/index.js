const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send({ Ping: 'Pong' });
});

app.post('/pipelines/parse', (req, res) => {
    const { nodes = [], edges = [] } = req.body;
    
    const num_nodes = nodes.length;
    const num_edges = edges.length;
    
    const is_dag = checkDAG(nodes, edges);
    
    res.json({ num_nodes, num_edges, is_dag });
});

function checkDAG(nodes, edges) {
    const adj = {};
    nodes.forEach(node => {
        adj[node.id] = [];
    });
    
    edges.forEach(edge => {
        if (adj[edge.source]) {
            adj[edge.source].push(edge.target);
        }
    });
    
    const visited = new Set();
    const recursionStack = new Set();
    
    function hasCycle(nodeId) {
        visited.add(nodeId);
        recursionStack.add(nodeId);
        
        const neighbors = adj[nodeId] || [];
        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                if (hasCycle(neighbor)) return true;
            } else if (recursionStack.has(neighbor)) {
                return true;
            }
        }
        
        recursionStack.delete(nodeId);
        return false;
    }
    
    for (const node of nodes) {
        if (!visited.has(node.id)) {
            if (hasCycle(node.id)) return false;
        }
    }
    
    return true;
}

const PORT = 8000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
