// 230. Kth Smallest Element in a BST

var kthSmallest = function(root, k) {

    let count = 0;
    let answer = 0;

    function inorder(node) {

        if (node === null) {
            return;
        }

        inorder(node.left);

        count++;

        if (count === k) {
            answer = node.val;
            return;
        }

        inorder(node.right);
    }

    inorder(root);

    return answer;
};