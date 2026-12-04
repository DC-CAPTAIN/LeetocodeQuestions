// 493. Reverse Pairs

var reversePairs = function(nums) {

    function mergeSort(left, right) {

        if (left >= right) {
            return 0;
        }

        let mid = left + Math.floor((right - left) / 2);

        // Count pairs in both halves
        let count = mergeSort(left, mid);
        count += mergeSort(mid + 1, right);

        // Count cross-half reverse pairs
        let j = mid + 1;

        for (let i = left; i <= mid; i++) {

            while (j <= right && nums[i] > 2 * nums[j]) {
                j++;
            }

            count += j - (mid + 1);
        }

        // Merge sorted halves
        merge(left, mid, right);

        return count;
    }

    function merge(left, mid, right) {

        let temp = [];

        let i = left;
        let j = mid + 1;

        while (i <= mid && j <= right) {

            if (nums[i] <= nums[j]) {
                temp.push(nums[i++]);
            } else {
                temp.push(nums[j++]);
            }
        }

        while (i <= mid) {
            temp.push(nums[i++]);
        }

        while (j <= right) {
            temp.push(nums[j++]);
        }

        // Copy merged elements back
        for (let k = 0; k < temp.length; k++) {
            nums[left + k] = temp[k];
        }
    }

    return mergeSort(0, nums.length - 1);
};
