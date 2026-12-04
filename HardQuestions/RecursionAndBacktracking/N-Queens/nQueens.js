// 51. N-Queens

var solveNQueens = function(n) {

    let result = [];

    let board = Array.from(
        { length: n },
        () => Array(n).fill('.')
    );

    function isSafe(row, col) {

        // Check same column
        for (let i = 0; i < row; i++) {
            if (board[i][col] === 'Q') {
                return false;
            }
        }

        // Check upper-left diagonal
        for (
            let i = row - 1, j = col - 1;
            i >= 0 && j >= 0;
            i--, j--
        ) {
            if (board[i][j] === 'Q') {
                return false;
            }
        }

        // Check upper-right diagonal
        for (
            let i = row - 1, j = col + 1;
            i >= 0 && j < n;
            i--, j++
        ) {
            if (board[i][j] === 'Q') {
                return false;
            }
        }

        return true;
    }

    function backtrack(row) {

        // All queens placed
        if (row === n) {
            result.push(
                board.map(r => r.join(''))
            );
            return;
        }

        for (let col = 0; col < n; col++) {

            if (isSafe(row, col)) {

                // Place queen
                board[row][col] = 'Q';

                // Move to next row
                backtrack(row + 1);

                // Backtrack
                board[row][col] = '.';
            }
        }
    }

    backtrack(0);

    return result;
};
