// 78. Subsets

var subsets = function(nums) {

    let result = [];
    let current = [];

    function backtrack(start) {

        // Store the current subset
        result.push([...current]);

        // Explore remaining elements
        for (let i = start; i < nums.length; i++) {

            // Include the current element
            current.push(nums[i]);

            // Recursive call
            backtrack(i + 1);

            // Backtrack
            current.pop();
        }
    }

    backtrack(0);

    return result;
};
