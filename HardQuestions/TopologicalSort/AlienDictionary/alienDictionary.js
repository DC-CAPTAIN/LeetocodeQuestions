// 269. Alien Dictionary

var alienOrder = function(words) {
    let graph = new Map();
    let indegree = new Map();

    // Initialize all unique characters.
    for (let word of words) {
        for (let ch of word) {
            if (!graph.has(ch)) {
                graph.set(ch, new Set());
                indegree.set(ch, 0);
            }
        }
    }

    // Build graph using adjacent words.
    for (let i = 0; i < words.length - 1; i++) {
        let first = words[i];
        let second = words[i + 1];

        let len = Math.min(first.length, second.length);
        let j = 0;

        while (j < len && first[j] === second[j]) {
            j++;
        }

        // Invalid prefix ordering.
        if (j === len) {
            if (first.length > second.length) return "";
            continue;
        }

        let from = first[j];
        let to = second[j];

        if (!graph.get(from).has(to)) {
            graph.get(from).add(to);
            indegree.set(to, indegree.get(to) + 1);
        }
    }

    // Topological sorting.
    let queue = [];

    for (let [ch, degree] of indegree) {
        if (degree === 0) {
            queue.push(ch);
        }
    }

    let front = 0;
    let result = "";

    while (front < queue.length) {
        let current = queue[front++];
        result += current;

        for (let next of graph.get(current)) {
            indegree.set(next, indegree.get(next) - 1);

            if (indegree.get(next) === 0) {
                queue.push(next);
            }
        }
    }

    return result.length === indegree.size ? result : "";
};