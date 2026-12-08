// 105. Construct Binary Tree from Preorder and Inorder Traversal

var buildTree = function(preorder, inorder) {

    let map = new Map();

    let preorderIndex = 0;

    // Store inorder indexes
    for (let i = 0; i < inorder.length; i++) {
        map.set(inorder[i], i);
    }

    function build(left, right) {

        if (left > right) {
            return null;
        }

        // Pick root from preorder
        let rootValue = preorder[preorderIndex++];

        let root = new TreeNode(rootValue);

        // Find root position
        let mid = map.get(rootValue);

        // Build left subtree
        root.left = build(left, mid - 1);

        // Build right subtree
        root.right = build(mid + 1, right);

        return root;
    }

    return build(0, inorder.length - 1);
};