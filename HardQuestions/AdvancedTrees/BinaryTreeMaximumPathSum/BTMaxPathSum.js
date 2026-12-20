// 124. Binary Tree Maximum Path Sum

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

var maxPathSum = function(root) {
    let maxSum = -Infinity;

    function maxGain(node) {
        if (node === null) return 0;

        let left = Math.max(0, maxGain(node.left));
        let right = Math.max(0, maxGain(node.right));

        maxSum = Math.max(maxSum, node.val + left + right);

        return node.val + Math.max(left, right);
    }

    maxGain(root);
    return maxSum;
};