// 743. Network Delay Time

var networkDelayTime = function(times, n, k) {
    let graph = Array.from({ length: n + 1 }, () => []);

    for (let [u, v, w] of times) {
        graph[u].push([v, w]);
    }

    let dist = new Array(n + 1).fill(Infinity);

    // Min heap
    class MinHeap {
        constructor() {
            this.heap = [];
        }

        push(value) {
            this.heap.push(value);
            let i = this.heap.length - 1;

            while (i > 0) {
                let p = Math.floor((i - 1) / 2);

                if (this.heap[p][1] <= value[1]) break;

                this.heap[i] = this.heap[p];
                i = p;
            }

            this.heap[i] = value;
        }

        pop() {
            let min = this.heap[0];
            let last = this.heap.pop();

            if (this.heap.length > 0) {
                let i = 0;

                while (true) {
                    let left = 2 * i + 1;
                    let right = 2 * i + 2;
                    let smallest = i;

                    if (
                        left < this.heap.length &&
                        this.heap[left][1] < last[1]
                    ) {
                        smallest = left;
                    }

                    if (
                        right < this.heap.length &&
                        this.heap[right][1] <
                            (smallest === i ? last[1] : this.heap[smallest][1])
                    ) {
                        smallest = right;
                    }

                    if (smallest === i) break;

                    this.heap[i] = this.heap[smallest];
                    i = smallest;
                }

                this.heap[i] = last;
            }

            return min;
        }

        isEmpty() {
            return this.heap.length === 0;
        }
    }

    let pq = new MinHeap();

    dist[k] = 0;
    pq.push([k, 0]);

    while (!pq.isEmpty()) {
        let [node, time] = pq.pop();

        if (time > dist[node]) continue;

        for (let [next, weight] of graph[node]) {
            let newTime = time + weight;

            if (newTime < dist[next]) {
                dist[next] = newTime;
                pq.push([next, newTime]);
            }
        }
    }

    let maxTime = 0;

    for (let i = 1; i <= n; i++) {
        if (dist[i] === Infinity) return -1;
        maxTime = Math.max(maxTime, dist[i]);
    }

    return maxTime;
};