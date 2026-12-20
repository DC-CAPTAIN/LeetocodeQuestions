// 399. Evaluate Division

var calcEquation = function(equations, values, queries) {
    let graph = new Map();

    for (let i = 0; i < equations.length; i++) {
        let [a, b] = equations[i];
        let value = values[i];

        if (!graph.has(a)) graph.set(a, new Map());
        if (!graph.has(b)) graph.set(b, new Map());

        graph.get(a).set(b, value);
        graph.get(b).set(a, 1 / value);
    }

    function dfs(current, target, visited) {
        if (!graph.has(current) || !graph.has(target)) {
            return -1.0;
        }

        if (current === target) return 1.0;

        visited.add(current);

        for (let [next, weight] of graph.get(current)) {
            if (!visited.has(next)) {
                let result = dfs(next, target, visited);

                if (result !== -1.0) {
                    return weight * result;
                }
            }
        }

        return -1.0;
    }

    let result = [];

    for (let [start, end] of queries) {
        result.push(dfs(start, end, new Set()));
    }

    return result;
};