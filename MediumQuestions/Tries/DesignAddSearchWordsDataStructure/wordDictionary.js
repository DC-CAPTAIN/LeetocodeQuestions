// 211. Design Add and Search Words Data Structure

var WordDictionary = function() {
    this.root = {};
};

WordDictionary.prototype.addWord = function(word) {
    let node = this.root;

    for (let ch of word) {
        if (!node[ch]) {
            node[ch] = {};
        }

        node = node[ch];
    }

    node.isEnd = true;
};

WordDictionary.prototype.search = function(word) {
    function dfs(index, node) {
        if (index === word.length) {
            return node.isEnd === true;
        }

        let ch = word[index];

        if (ch === '.') {
            for (let key in node) {
                if (key !== 'isEnd' && dfs(index + 1, node[key])) {
                    return true;
                }
            }
            return false;
        }

        if (!node[ch]) return false;

        return dfs(index + 1, node[ch]);
    }

    return dfs(0, this.root);
};