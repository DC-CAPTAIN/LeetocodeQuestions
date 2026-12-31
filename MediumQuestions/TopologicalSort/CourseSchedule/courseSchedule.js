// 207. Course Schedule

var canFinish = function(numCourses, prerequisites) {
    let graph = Array.from({ length: numCourses }, () => []);
    let indegree = new Array(numCourses).fill(0);

    for (let [course, pre] of prerequisites) {
        graph[pre].push(course);
        indegree[course]++;
    }

    let queue = [];

    for (let i = 0; i < numCourses; i++) {
        if (indegree[i] === 0) {
            queue.push(i);
        }
    }

    let front = 0;
    let completed = 0;

    while (front < queue.length) {
        let course = queue[front++];
        completed++;

        for (let next of graph[course]) {
            indegree[next]--;

            if (indegree[next] === 0) {
                queue.push(next);
            }
        }
    }

    return completed === numCourses;
};