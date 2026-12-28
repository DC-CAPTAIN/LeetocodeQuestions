// 684. Redundant Connection

var findRedundantConnection = function(edges) {
    let n = edges.length;
    let parent = Array.from({ length: n + 1 }, (_, i) => i);
    let rank = new Array(n + 1).fill(0);

    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    function union(x, y) {
        let rootX = find(x);
        let rootY = find(y);

        if (rootX === rootY) return false;

        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }

        return true;
    }

    for (let edge of edges) {
        let [u, v] = edge;

        if (!union(u, v)) {
            return edge;
        }
    }

    return [];
};