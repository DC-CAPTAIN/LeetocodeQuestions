// 909. Snakes and Ladders

var snakesAndLadders = function(board) {
    let n = board.length;
    let visited = new Array(n * n + 1).fill(false);

    let queue = [1];
    let front = 0;

    visited[1] = true;
    let moves = 0;

    function getPosition(square) {
        let rowFromBottom = Math.floor((square - 1) / n);
        let col = (square - 1) % n;

        let row = n - 1 - rowFromBottom;

        if (rowFromBottom % 2 === 1) {
            col = n - 1 - col;
        }

        return [row, col];
    }

    while (front < queue.length) {
        let size = queue.length - front;

        for (let i = 0; i < size; i++) {
            let current = queue[front++];

            if (current === n * n) return moves;

            for (let dice = 1; dice <= 6 && current + dice <= n * n; dice++) {
                let next = current + dice;

                let [r, c] = getPosition(next);

                if (board[r][c] !== -1) {
                    next = board[r][c];
                }

                if (!visited[next]) {
                    visited[next] = true;
                    queue.push(next);
                }
            }
        }

        moves++;
    }

    return -1;
};