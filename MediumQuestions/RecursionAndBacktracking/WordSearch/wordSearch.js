// 79. Word Search

var exist = function(board, word) {

    let rows = board.length;
    let cols = board[0].length;

    // Try every cell as a starting point
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {

            if (dfs(i, j, 0)) {
                return true;
            }
        }
    }

    return false;

    function dfs(row, col, index) {

        // All characters matched
        if (index === word.length) {
            return true;
        }

        // Check boundaries and character match
        if (
            row < 0 || col < 0 ||
            row >= rows || col >= cols ||
            board[row][col] !== word[index]
        ) {
            return false;
        }

        // Mark current cell as visited
        let temp = board[row][col];
        board[row][col] = '#';

        // Explore four directions
        let found =
            dfs(row - 1, col, index + 1) ||
            dfs(row + 1, col, index + 1) ||
            dfs(row, col - 1, index + 1) ||
            dfs(row, col + 1, index + 1);

        // Restore original character
        board[row][col] = temp;

        return found;
    }
};
