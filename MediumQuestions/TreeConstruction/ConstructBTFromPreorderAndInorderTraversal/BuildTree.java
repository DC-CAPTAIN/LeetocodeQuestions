// 105. Construct Binary Tree from Preorder and Inorder Traversal

package MediumQuestions.TreeConstruction.ConstructBTFromPreorderAndInorderTraversal;

import java.util.HashMap;
import java.util.Map;

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int x) {
        val = x;
    }
}

public class BuildTree {
    Map<Integer, Integer> hm = new HashMap<>();
    int preorderIndex = 0;

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        for(int i = 0; i < inorder.length; i++){
            hm.put(inorder[i], i);
        }

        return build(preorder, 0, inorder.length - 1);
    }

    private TreeNode build(int[] preorder, int left, int right){
        if(left > right) return null;

        int rootValue = preorder[preorderIndex++];

        TreeNode root = new TreeNode(rootValue);

        int mid = hm.get(rootValue);

        root.left = build(preorder, left, mid - 1);
        root.right = build(preorder, mid + 1, right);

        return root;
    }
}
