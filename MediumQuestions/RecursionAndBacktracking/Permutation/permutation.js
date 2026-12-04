// 46. Permutations

var permute = function(nums) {

    let result = [];
    let current = [];
    let used = new Array(nums.length).fill(false);

    function permutation() {

        // Base case: permutation is complete
        if (current.length === nums.length) {
            result.push([...current]);
            return;
        }

        for (let i = 0; i < nums.length; i++) {

            // Skip already used elements
            if (used[i]) {
                continue;
            }

            // Choose an element
            current.push(nums[i]);
            used[i] = true;

            // Explore next position
            permutation();

            // Backtrack
            current.pop();
            used[i] = false;
        }
    }

    permutation();

    return result;
};
