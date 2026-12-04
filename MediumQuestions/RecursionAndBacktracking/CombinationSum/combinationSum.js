// 39. Combination Sum

var combinationSum = function(candidates, target) {

    let result = [];
    let current = [];

    function backtrack(start, remaining) {

        // Target reached
        if (remaining === 0) {
            result.push([...current]);
            return;
        }

        // Target exceeded
        if (remaining < 0) {
            return;
        }

        for (let i = start; i < candidates.length; i++) {

            // Choose a candidate
            current.push(candidates[i]);

            // Same index allows reuse
            backtrack(i, remaining - candidates[i]);

            // Backtrack
            current.pop();
        }
    }

    backtrack(0, target);

    return result;
};
