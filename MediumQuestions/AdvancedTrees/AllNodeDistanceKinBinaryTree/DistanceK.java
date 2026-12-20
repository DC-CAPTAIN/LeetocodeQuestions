// 863. All Nodes Distance K in Binary Tree

package MediumQuestions.AdvancedTrees.AllNodeDistanceKinBinaryTree;

import java.util.*;

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int x) {
        val = x;
    }
}

public class DistanceK {
    Map<TreeNode, TreeNode> parent = new HashMap<>();
    List<Integer> result = new ArrayList<>();

    public List<Integer> distanceK(TreeNode root, TreeNode target, int k) {
        findParent(root, null);

        Set<TreeNode> visited = new HashSet<>();
        Queue<TreeNode> queue = new LinkedList<>();

        queue.offer(target);
        visited.add(target);

        int distance = 0;

        while (!queue.isEmpty()) {
            int size = queue.size();

            if (distance == k) {
                while (!queue.isEmpty()) {
                    result.add(queue.poll().val);
                }
                break;
            }

            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();

                TreeNode[] neighbors = {
                    node.left, node.right, parent.get(node)
                };

                for (TreeNode neighbor : neighbors) {
                    if (neighbor != null && visited.add(neighbor)) {
                        queue.offer(neighbor);
                    }
                }
            }
            distance++;
        }

        return result;
    }

    private void findParent(TreeNode node, TreeNode par) {
        if (node == null) return;

        parent.put(node, par);

        findParent(node.left, node);
        findParent(node.right, node);
    }
}
