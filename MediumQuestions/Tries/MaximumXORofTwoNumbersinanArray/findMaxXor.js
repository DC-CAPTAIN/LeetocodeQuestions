// 421. Maximum XOR of Two Numbers in an Array

var findMaximumXOR = function(nums) {
    let root = {};

    function insert(num) {
        let node = root;

        for (let i = 31; i >= 0; i--) {
            let bit = Math.floor(num / (2 ** i)) % 2;

            if (!node[bit]) {
                node[bit] = {};
            }

            node = node[bit];
        }
    }

    function findMaxXor(num) {
        let node = root;
        let xor = 0;

        for (let i = 31; i >= 0; i--) {
            let bit = Math.floor(num / (2 ** i)) % 2;
            let opposite = 1 - bit;

            if (node[opposite]) {
                xor += 2 ** i;
                node = node[opposite];
            } else {
                node = node[bit];
            }
        }

        return xor;
    }

    for (let num of nums) {
        insert(num);
    }

    let maxXor = 0;

    for (let num of nums) {
        maxXor = Math.max(maxXor, findMaxXor(num));
    }

    return maxXor;
};