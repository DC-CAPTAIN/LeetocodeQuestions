// 112. Path Sum

var hasPathSum = function(root, targetSum) {

    // Base condition
    if (root === null) {
        return false;
    }

    // Subtract current node value
    targetSum -= root.val;

    // Check whether current node is a leaf
    if (root.left === null && root.right === null) {
        return targetSum === 0;
    }

    // Check left and right subtrees
    return hasPathSum(root.left, targetSum) ||
           hasPathSum(root.right, targetSum);
};
