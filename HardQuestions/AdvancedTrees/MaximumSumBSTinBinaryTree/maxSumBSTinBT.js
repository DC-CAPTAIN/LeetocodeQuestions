// 1373. Maximum Sum BST in Binary Tree

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

var maxSumBST = function(root) {
    let maxSum = 0;

    function postorder(node) {
        if (node === null) {
            return [1, Infinity, -Infinity, 0];
        }

        let left = postorder(node.left);
        let right = postorder(node.right);

        if (
            left[0] === 1 &&
            right[0] === 1 &&
            node.val > left[2] &&
            node.val < right[1]
        ) {
            let sum = node.val + left[3] + right[3];

            maxSum = Math.max(maxSum, sum);

            return [
                1,
                Math.min(node.val, left[1]),
                Math.max(node.val, right[2]),
                sum
            ];
        }

        return [0, 0, 0, 0];
    }

    postorder(root);
    return maxSum;
};