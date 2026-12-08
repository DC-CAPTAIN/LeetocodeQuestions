var recoverTree = function(root) {

    let first = null;
    let second = null;
    let prev = null;

    function inorder(node) {

        if (node === null) {
            return;
        }

        // Visit left subtree
        inorder(node.left);

        // Find misplaced nodes
        if (prev !== null && prev.val > node.val) {

            if (first === null) {
                first = prev;
            }

            second = node;
        }

        prev = node;

        // Visit right subtree
        inorder(node.right);
    }

    inorder(root);

    // Swap incorrect values
    let temp = first.val;
    first.val = second.val;
    second.val = temp;
};