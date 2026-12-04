// 226. Invert Binary Tree

package EasyQuestions.DFSonTree.InvertTree;

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int x) {
        val = x;
    }
}

public class InvertTree {
    public TreeNode invertTree(TreeNode root) {

        // Base condition
        if (root == null) {
            return null;
        }

        // Swap left and right subtrees
        TreeNode temp = root.left;
        root.left = root.right;
        root.right = temp;

        // Recursively invert both subtrees
        invertTree(root.left);
        invertTree(root.right);

        return root;
    }
}
