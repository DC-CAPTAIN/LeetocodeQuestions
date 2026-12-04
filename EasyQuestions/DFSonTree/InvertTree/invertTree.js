// 226. Invert Binary Tree

var invertTree = function(root) {

    // Base condition
    if (root === null) {
        return null;
    }

    // Swap left and right children
    let temp = root.left;
    root.left = root.right;
    root.right = temp;

    // Recursively invert both subtrees
    invertTree(root.left);
    invertTree(root.right);

    return root;
};
