// 863. All Nodes Distance K in Binary Tree

var distanceK = function(root, target, k) {
    let parent = new Map();
    let result = [];

    function findParent(node, par) {
        if (node === null) return;

        parent.set(node, par);

        findParent(node.left, node);
        findParent(node.right, node);
    }

    findParent(root, null);

    let queue = [target];
    let visited = new Set([target]);
    let front = 0;
    let distance = 0;

    while (front < queue.length) {
        let size = queue.length - front;

        if (distance === k) {
            while (front < queue.length) {
                result.push(queue[front++].val);
            }
            break;
        }

        for (let i = 0; i < size; i++) {
            let node = queue[front++];

            let neighbors = [
                node.left,
                node.right,
                parent.get(node)
            ];

            for (let neighbor of neighbors) {
                if (neighbor && !visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }

        distance++;
    }

    return result;
};