// 417. Pacific Atlantic Water Flow

var pacificAtlantic = function(heights) {
    let rows = heights.length;
    let cols = heights[0].length;

    let pacific = Array.from(
        { length: rows },
        () => new Array(cols).fill(false)
    );

    let atlantic = Array.from(
        { length: rows },
        () => new Array(cols).fill(false)
    );

    let directions = [
        [1, 0], [-1, 0], [0, 1], [0, -1]
    ];

    function dfs(r, c, visited) {
        if (visited[r][c]) return;

        visited[r][c] = true;

        for (let [dr, dc] of directions) {
            let nr = r + dr;
            let nc = c + dc;

            if (
                nr >= 0 && nc >= 0 &&
                nr < rows && nc < cols &&
                !visited[nr][nc] &&
                heights[nr][nc] >= heights[r][c]
            ) {
                dfs(nr, nc, visited);
            }
        }
    }

    // Pacific boundaries
    for (let i = 0; i < rows; i++) {
        dfs(i, 0, pacific);
    }

    for (let j = 0; j < cols; j++) {
        dfs(0, j, pacific);
    }

    // Atlantic boundaries
    for (let i = 0; i < rows; i++) {
        dfs(i, cols - 1, atlantic);
    }

    for (let j = 0; j < cols; j++) {
        dfs(rows - 1, j, atlantic);
    }

    let result = [];

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (pacific[i][j] && atlantic[i][j]) {
                result.push([i, j]);
            }
        }
    }

    return result;
};