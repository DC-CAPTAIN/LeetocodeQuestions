// 994. Rotting Oranges

var orangesRotting = function(grid) {
    let rows = grid.length;
    let cols = grid[0].length;

    let queue = [];
    let front = 0;
    let fresh = 0;
    let minutes = 0;

    let directions = [
        [1, 0], [-1, 0], [0, 1], [0, -1]
    ];

    // Add rotten oranges and count fresh oranges
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 2) {
                queue.push([i, j]);
            } else if (grid[i][j] === 1) {
                fresh++;
            }
        }
    }

    while (front < queue.length && fresh > 0) {
        let size = queue.length - front;

        for (let i = 0; i < size; i++) {
            let [r, c] = queue[front++];

            for (let [dr, dc] of directions) {
                let nr = r + dr;
                let nc = c + dc;

                if (
                    nr >= 0 && nc >= 0 &&
                    nr < rows && nc < cols &&
                    grid[nr][nc] === 1
                ) {
                    grid[nr][nc] = 2;
                    fresh--;

                    queue.push([nr, nc]);
                }
            }
        }

        minutes++;
    }

    return fresh === 0 ? minutes : -1;
};