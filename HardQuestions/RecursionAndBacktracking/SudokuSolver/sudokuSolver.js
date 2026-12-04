// 37. Sudoku Solver

var solveSudoku = function(board) {

    function isValid(row, col, num) {

        for (let i = 0; i < 9; i++) {

            // Check row
            if (board[row][i] === num) {
                return false;
            }

            // Check column
            if (board[i][col] === num) {
                return false;
            }

            // Check 3x3 box
            let boxRow = 3 * Math.floor(row / 3)
                         + Math.floor(i / 3);

            let boxCol = 3 * Math.floor(col / 3)
                         + (i % 3);

            if (board[boxRow][boxCol] === num) {
                return false;
            }
        }

        return true;
    }

    function solve() {

        // Find an empty cell
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {

                if (board[row][col] === '.') {

                    // Try digits 1 to 9
                    for (let num = 1; num <= 9; num++) {

                        let digit = String(num);

                        if (isValid(row, col, digit)) {

                            // Place digit
                            board[row][col] = digit;

                            // Solve remaining board
                            if (solve()) {
                                return true;
                            }

                            // Backtrack
                            board[row][col] = '.';
                        }
                    }

                    return false;
                }
            }
        }

        return true;
    }

    solve();
};
