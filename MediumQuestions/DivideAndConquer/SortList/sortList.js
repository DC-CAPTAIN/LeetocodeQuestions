// 148. Sort List

var sortList = function(head) {

    // Base case
    if (head === null || head.next === null) {
        return head;
    }

    // Find the middle
    let slow = head;
    let fast = head;
    let prev = null;

    while (fast !== null && fast.next !== null) {
        prev = slow;
        slow = slow.next;
        fast = fast.next.next;
    }

    // Split into two halves
    prev.next = null;

    // Recursively sort both halves
    let left = sortList(head);
    let right = sortList(slow);

    // Merge both sorted halves
    return merge(left, right);
};

function merge(list1, list2) {

    let dummy = new ListNode(-1);
    let current = dummy;

    while (list1 !== null && list2 !== null) {

        if (list1.val <= list2.val) {
            current.next = list1;
            list1 = list1.next;
        } else {
            current.next = list2;
            list2 = list2.next;
        }

        current = current.next;
    }

    // Attach remaining nodes
    if (list1 !== null) {
        current.next = list1;
    } else {
        current.next = list2;
    }

    return dummy.next;
}
