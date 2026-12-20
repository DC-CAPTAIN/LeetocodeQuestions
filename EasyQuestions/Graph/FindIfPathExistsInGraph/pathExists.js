// 1971. Find if Path Exists in Graph

var validPath = function(n, edges, source, destination) {
    let graph = Array.from({ length: n }, () => []);

    for (let [u, v] of edges) {
        graph[u].push(v);
        graph[v].push(u);
    }

    let visited = new Array(n).fill(false);
    let queue = [source];
    let front = 0;

    visited[source] = true;

    while (front < queue.length) {
        let node = queue[front++];

        if (node === destination) return true;

        for (let neighbor of graph[node]) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                queue.push(neighbor);
            }
        }
    }

    return false;
};