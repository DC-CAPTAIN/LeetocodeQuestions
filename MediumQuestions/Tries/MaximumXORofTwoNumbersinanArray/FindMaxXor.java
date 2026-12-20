// 421. Maximum XOR of Two Numbers in an Array

package MediumQuestions.Tries.MaximumXORofTwoNumbersinanArray;

public class FindMaxXor {
    class TrieNode {
        TrieNode[] children = new TrieNode[2];
    }

    public int findMaximumXOR(int[] nums) {
        TrieNode root = new TrieNode();

        for (int num : nums) {
            insert(root, num);
        }

        int maxXor = 0;

        for (int num : nums) {
            maxXor = Math.max(maxXor, findMaxXor(root, num));
        }

        return maxXor;
    }

    private void insert(TrieNode root, int num) {
        TrieNode node = root;

        for (int i = 31; i >= 0; i--) {
            int bit = (num >>> i) & 1;

            if (node.children[bit] == null) {
                node.children[bit] = new TrieNode();
            }

            node = node.children[bit];
        }
    }

    private int findMaxXor(TrieNode root, int num) {
        TrieNode node = root;
        int xor = 0;

        for (int i = 31; i >= 0; i--) {
            int bit = (num >>> i) & 1;
            int opposite = 1 - bit;

            if (node.children[opposite] != null) {
                xor |= (1 << i);
                node = node.children[opposite];
            } else {
                node = node.children[bit];
            }
        }

        return xor;
    }
}
