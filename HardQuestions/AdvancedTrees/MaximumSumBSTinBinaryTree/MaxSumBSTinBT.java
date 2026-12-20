// 1373. Maximum Sum BST in Binary Tree

package HardQuestions.AdvancedTrees.MaximumSumBSTinBinaryTree;

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int x) {
        val = x;
    }
}

public class MaxSumBSTinBT {
    int maxSum = 0;

    public int maxSumBST(TreeNode root) {
        postorder(root);
        return maxSum;
    }

    // Returns: {isBST, min, max, sum}
    private int[] postorder(TreeNode node) {
        if (node == null) {
            return new int[]{1, Integer.MAX_VALUE, Integer.MIN_VALUE, 0};
        }

        int[] left = postorder(node.left);
        int[] right = postorder(node.right);

        if (left[0] == 1 && right[0] == 1 &&
            node.val > left[2] && node.val < right[1]) {

            int sum = node.val + left[3] + right[3];
            maxSum = Math.max(maxSum, sum);

            return new int[]{
                1,
                Math.min(node.val, left[1]),
                Math.max(node.val, right[2]),
                sum
            };
        }

        return new int[]{0, 0, 0, 0};
    }
}
