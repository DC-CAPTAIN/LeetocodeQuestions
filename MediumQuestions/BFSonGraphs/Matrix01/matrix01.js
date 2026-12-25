// 542. 01 Matrix

var updateMatrix = function(mat) {
    let rows = mat.length;
    let cols = mat[0].length;

    let queue = [];
    let front = 0;

    let directions = [
        [1, 0], [-1, 0], [0, 1], [0, -1]
    ];

    // Add all zero cells to the queue
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (mat[i][j] === 0) {
                queue.push([i, j]);
            } else {
                mat[i][j] = -1;
            }
        }
    }

    // Multi-source BFS
    while (front < queue.length) {
        let [r, c] = queue[front++];

        for (let [dr, dc] of directions) {
            let nr = r + dr;
            let nc = c + dc;

            if (
                nr >= 0 && nc >= 0 &&
                nr < rows && nc < cols &&
                mat[nr][nc] === -1
            ) {
                mat[nr][nc] = mat[r][c] + 1;
                queue.push([nr, nc]);
            }
        }
    }

    return mat;
};