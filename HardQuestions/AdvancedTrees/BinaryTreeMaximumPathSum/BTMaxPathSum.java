// 124. Binary Tree Maximum Path Sum

package HardQuestions.AdvancedTrees.BinaryTreeMaximumPathSum;

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int x) {
        val = x;
    }
}

public class BTMaxPathSum {
    int maxSum = Integer.MIN_VALUE;
    public int maxPathSum(TreeNode root) {
        maxGain(root);
        return maxSum;
    }

    private int maxGain(TreeNode root){
        if(root == null) return 0;

        int left = Math.max(0, maxGain(root.left));
        int right = Math.max(0, maxGain(root.right));

        maxSum = Math.max(maxSum, root.val + left + right);

        return root.val + Math.max(left, right);
    }
}
