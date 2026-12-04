// 199. Binary Tree Right Side View

var rightSideView = function(root) {
    let result = [];

    if (root === null) {
        return result;
    }

    let queue = [root];
    let front = 0;

    while (front < queue.length) {
        let size = queue.length - front;

        for (let i = 0; i < size; i++) {
            let current = queue[front++];

            if (i === size - 1) {
                result.push(current.val);
            }

            if (current.left !== null) {
                queue.push(current.left);
            }

            if (current.right !== null) {
                queue.push(current.right);
            }
        }
    }

    return result;
};