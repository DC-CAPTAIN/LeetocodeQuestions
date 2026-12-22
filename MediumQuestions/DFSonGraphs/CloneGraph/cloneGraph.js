var cloneGraph = function(node) {
    if (node === null) return null;

    let visited = new Map();

    function dfs(current) {
        if (visited.has(current)) {
            return visited.get(current);
        }

        let clone = new Node(current.val);
        visited.set(current, clone);

        for (let neighbor of current.neighbors) {
            clone.neighbors.push(dfs(neighbor));
        }

        return clone;
    }

    return dfs(node);
};