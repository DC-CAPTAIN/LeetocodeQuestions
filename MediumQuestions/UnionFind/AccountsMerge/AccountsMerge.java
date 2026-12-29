// 721. Accounts Merge

package MediumQuestions.UnionFind.AccountsMerge;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class AccountsMerge {
    public List<List<String>> accountsMerge(List<List<String>> accounts) {
        Map<String, String> parent = new HashMap<>();
        Map<String, Integer> rank = new HashMap<>();
        Map<String, String> emailToName = new HashMap<>();

        for(List<String> account : accounts){
            String name = account.get(0);

            for(int i = 1; i < account.size(); i++){
                String email = account.get(i);

                parent.putIfAbsent(email, email);
                rank.putIfAbsent(email, 0);
                emailToName.put(email, name);

                union(parent, rank, account.get(1), email);
            }
        }
        Map<String, List<String>> merged = new HashMap<>();

        for(String email : parent.keySet()){
            String root = find(parent, email);
            merged.computeIfAbsent(root, k -> new ArrayList<>()).add(email);
        }

        List<List<String>> result = new ArrayList<>();

        for(List<String> emails : merged.values()){
            Collections.sort(emails);

            List<String> account = new ArrayList<>();
            account.add(emailToName.get(emails.get(0)));
            account.addAll(emails);

            result.add(account);
        } 
        return result;
    }

    private String find(Map<String, String> parent, String email){
        if(!parent.get(email).equals(email)){
            parent.put(email, find(parent, parent.get(email)));
        }
        return parent.get(email);
    }

    private void union(Map<String, String> parent, Map<String, Integer> rank, String a, String b){
        String rootA = find(parent, a);
        String rootB = find(parent, b);

        if(rootA.equals(rootB)) return;

        if(rank.get(rootA) < rank.get(rootB)){
            parent.put(rootA, rootB);
        }
        else if(rank.get(rootA) > rank.get(rootB)){
            parent.put(rootB, rootA);
        }
        else{
            parent.put(rootB, rootA);
            rank.put(rootA, rank.get(rootA) + 1);
        }
    }
}
