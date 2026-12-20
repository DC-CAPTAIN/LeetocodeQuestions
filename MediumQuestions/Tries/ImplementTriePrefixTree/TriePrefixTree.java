// 208. Implement Trie (Prefix Tree)

package MediumQuestions.Tries.ImplementTriePrefixTree;

public class TriePrefixTree {
    class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd = false;
    }

    private TrieNode root;

    public TriePrefixTree(){
        root = new TrieNode();
    }
    
    public void insert(String word) {
        TrieNode node = root;

        for(char ch : word.toCharArray()){
            int index = ch - 'a';

            if(node.children[index] == null){
                node.children[index] = new TrieNode();
            }

            node = node.children[index];
        }

        node.isEnd = true;
    }
    
    public boolean search(String word) {
        TrieNode node = searchPrefix(word);
        return node != null && node.isEnd;
    }
    
    public boolean startsWith(String prefix) {
        return searchPrefix(prefix) != null;
    }

    private TrieNode searchPrefix(String prefix){
        TrieNode node = root;

        for(char ch : prefix.toCharArray()){
            int index = ch - 'a';

            if(node.children[index] == null){
                return null;
            }

            node = node.children[index];
        }

        return node;
    }
}
