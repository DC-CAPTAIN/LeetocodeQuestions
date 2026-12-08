// 297. Serialize and Deserialize Binary Tree

package HardQuestions.TreeConstruction.SerializeAndDeserializeBT;

import java.util.Arrays;
import java.util.LinkedList;
import java.util.Queue;

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int x) {
        val = x;
    }
}

public class SerializeAndDeserializeBT {
    // Encodes a tree to a single string.
    public String serialize(TreeNode root) {
        StringBuilder result = new StringBuilder();
        preorder(root, result);
        return result.toString();
    }

    private void preorder(TreeNode root, StringBuilder result){
        if(root == null){
            result.append("N,");
            return;
        }

        result.append(root.val).append(",");

        preorder(root.left, result);
        preorder(root.right, result);
    }

    // Decodes your encoded data to tree.
    public TreeNode deserialize(String data) {
        Queue<String> queue = new LinkedList<>(Arrays.asList(data.split(",")));

        return buildTree(queue);
    }

    private TreeNode buildTree(Queue<String> queue){
        String value = queue.poll();

        if(value.equals("N")) return null;

        TreeNode root = new TreeNode(Integer.parseInt(value));

        root.left = buildTree(queue);
        root.right = buildTree(queue);

        return root;
    }
}
