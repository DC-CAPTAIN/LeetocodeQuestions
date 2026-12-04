// 543. Diameter of Binary Tree

var diameterOfBinaryTree = function(root) {

    let diameter = 0;

    function height(node) {

        // Base condition
        if (node === null) {
            return 0;
        }

        // Calculate left and right heights
        let leftHeight = height(node.left);
        let rightHeight = height(node.right);

        // Update maximum diameter
        diameter = Math.max(
            diameter,
            leftHeight + rightHeight
        );

        // Return current subtree height
        return Math.max(leftHeight, rightHeight) + 1;
    }

    height(root);

    return diameter;
};
