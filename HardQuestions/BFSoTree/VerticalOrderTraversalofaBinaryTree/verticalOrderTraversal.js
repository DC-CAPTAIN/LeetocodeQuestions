// 987. Vertical Order Traversal of a Binary Tree

var verticalTraversal = function(root) {
    if (root === null) return [];

    let nodes = [];
    let queue = [[root, 0, 0]];
    let front = 0;

    while (front < queue.length) {
        let [node, row, col] = queue[front++];

        nodes.push([col, row, node.val]);

        if (node.left !== null) {
            queue.push([node.left, row + 1, col - 1]);
        }

        if (node.right !== null) {
            queue.push([node.right, row + 1, col + 1]);
        }
    }

    // Sort by column, then row, then value
    nodes.sort((a, b) => {
        if (a[0] !== b[0]) return a[0] - b[0];
        if (a[1] !== b[1]) return a[1] - b[1];
        return a[2] - b[2];
    });

    let result = [];
    let previousCol = -Infinity;

    for (let [col, row, val] of nodes) {

        if (col !== previousCol) {
            result.push([]);
            previousCol = col;
        }

        result[result.length - 1].push(val);
    }

    return result;
};