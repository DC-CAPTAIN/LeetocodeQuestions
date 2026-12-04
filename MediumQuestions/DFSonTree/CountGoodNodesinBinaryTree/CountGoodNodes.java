// 1448. Count Good Nodes in Binary Tree

package MediumQuestions.DFSonTree.CountGoodNodesinBinaryTree;

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int x) {
        val = x;
    }
}

public class CountGoodNodes {
    public int goodNodes(TreeNode root) {
        return dfs(root, Integer.MIN_VALUE);
    }

    private int dfs(TreeNode root, int maxValue){
        if(root == null) return 0;

        int count = 0;

        if(root.val >= maxValue) count = 1;

        maxValue = Math.max(maxValue, root.val);

        count += dfs(root.left, maxValue);
        count += dfs(root.right, maxValue);

        return count;
    }
}
