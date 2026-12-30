// 827. Making A Large Island

var largestIsland = function(grid) {
    let n = grid.length;

    let parent = Array.from({ length: n * n }, (_, i) => i);
    let size = new Array(n * n).fill(1);

    let directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];

    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    function union(a, b) {
        let rootA = find(a);
        let rootB = find(b);

        if (rootA === rootB) return;

        if (size[rootA] < size[rootB]) {
            [rootA, rootB] = [rootB, rootA];
        }

        parent[rootB] = rootA;
        size[rootA] += size[rootB];
    }

    // Connect all adjacent land cells.
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 0) continue;

            for (let [dr, dc] of directions) {
                let nr = r + dr;
                let nc = c + dc;

                if (
                    nr >= 0 && nc >= 0 &&
                    nr < n && nc < n &&
                    grid[nr][nc] === 1
                ) {
                    union(r * n + c, nr * n + nc);
                }
            }
        }
    }

    let maxIsland = 0;
    let hasZero = false;

    // Try converting each zero into land.
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                maxIsland = Math.max(
                    maxIsland,
                    size[find(r * n + c)]
                );
                continue;
            }

            hasZero = true;

            let uniqueRoots = new Set();
            let currentSize = 1;

            for (let [dr, dc] of directions) {
                let nr = r + dr;
                let nc = c + dc;

                if (
                    nr >= 0 && nc >= 0 &&
                    nr < n && nc < n &&
                    grid[nr][nc] === 1
                ) {
                    let root = find(nr * n + nc);

                    if (!uniqueRoots.has(root)) {
                        uniqueRoots.add(root);
                        currentSize += size[root];
                    }
                }
            }

            maxIsland = Math.max(maxIsland, currentSize);
        }
    }

    return hasZero ? maxIsland : n * n;
};