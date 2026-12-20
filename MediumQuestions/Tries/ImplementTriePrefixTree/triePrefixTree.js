// 208. Implement Trie (Prefix Tree)

var Trie = function() {
    this.root = {};
};

Trie.prototype.insert = function(word) {
    let node = this.root;

    for (let ch of word) {
        if (!node[ch]) {
            node[ch] = {};
        }
        node = node[ch];
    }

    node.isEnd = true;
};

Trie.prototype.search = function(word) {
    let node = this.root;

    for (let ch of word) {
        if (!node[ch]) return false;
        node = node[ch];
    }

    return node.isEnd === true;
};

Trie.prototype.startsWith = function(prefix) {
    let node = this.root;

    for (let ch of prefix) {
        if (!node[ch]) return false;
        node = node[ch];
    }

    return true;
};