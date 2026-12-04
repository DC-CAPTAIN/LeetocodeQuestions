// 102. Binary Tree Level Order Traversal

var levelOrder = function(root) {

    let result = [];

    // Handle empty tree
    if (root === null) {
        return result;
    }

    // Create queue
    let queue = [root];
    let front = 0;

    while (front < queue.length) {

        // Number of nodes at current level
        let size = queue.length - front;

        let level = [];

        for (let i = 0; i < size; i++) {

            let current = queue[front++];

            level.push(current.val);

            // Add left child
            if (current.left !== null) {
                queue.push(current.left);
            }

            // Add right child
            if (current.right !== null) {
                queue.push(current.right);
            }
        }

        // Store current level
        result.push(level);
    }

    return result;
};
