// 1448. Count Good Nodes in Binary Tree


var goodNodes = function(root) {

    function dfs(node, maxValue) {

        // Base condition
        if (node === null) {
            return 0;
        }

        let count = 0;

        // Check whether current node is good
        if (node.val >= maxValue) {
            count = 1;
        }

        // Update maximum value
        maxValue = Math.max(maxValue, node.val);

        // Explore left and right subtrees
        count += dfs(node.left, maxValue);
        count += dfs(node.right, maxValue);

        return count;
    }

    return dfs(root, -Infinity);
};
