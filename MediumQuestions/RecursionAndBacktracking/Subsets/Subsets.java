// 78. Subsets

package MediumQuestions.RecursionAndBacktracking.Subsets;

import java.util.ArrayList;
import java.util.List;

public class Subsets {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> current = new ArrayList<>();

        backtrack(0, nums, current, result);

        return result;
    }

    private void backtrack(
        int start,
        int[] nums,
        List<Integer> current,
        List<List<Integer>> result
    ) {
        // Store the current subset
        result.add(new ArrayList<>(current));

        // Explore remaining elements
        for (int i = start; i < nums.length; i++) {

            // Include the current element
            current.add(nums[i]);

            // Generate subsets using the next elements
            backtrack(i + 1, nums, current, result);

            // Backtrack: remove the last element
            current.remove(current.size() - 1);
        }
    }
}
