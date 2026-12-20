var findWords = function(board, words) {
    let root = {};
    let result = [];

    let rows = board.length;
    let cols = board[0].length;

    // Build Trie
    for (let word of words) {
        let node = root;

        for (let ch of word) {
            if (!node[ch]) {
                node[ch] = {};
            }

            node = node[ch];
        }

        node.word = word;
    }

    function dfs(r, c, node) {
        if (
            r < 0 || c < 0 ||
            r >= rows || c >= cols
        ) {
            return;
        }

        let ch = board[r][c];

        if (ch === '#' || !node[ch]) {
            return;
        }

        node = node[ch];

        if (node.word) {
            result.push(node.word);
            node.word = null;
        }

        board[r][c] = '#';

        dfs(r + 1, c, node);
        dfs(r - 1, c, node);
        dfs(r, c + 1, node);
        dfs(r, c - 1, node);

        board[r][c] = ch;
    }

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            dfs(i, j, root);
        }
    }

    return result;
};