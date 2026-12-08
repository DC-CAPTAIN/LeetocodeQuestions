// 230. Kth Smallest Element in a BST

package MediumQuestions.BinarySearchTrees.KthSmallestElementinBST;

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int x) {
        val = x;
    }
}

public class KthSmallestElement {
    int count = 0;
    int answer = 0;

    public int kthSmallest(TreeNode root, int k) {
        inorder(root, k);
        return answer;
    }

    private boolean inorder(TreeNode root, int k) {

        if (root == null) return false;

        if (inorder(root.left, k)) return true;

        count++;

        if (count == k) {
            answer = root.val;
            return true;
        }

        return inorder(root.right, k);
    }
}
