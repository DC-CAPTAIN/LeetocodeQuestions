// 295. Find Median from Data Stream

var MedianFinder = function() {
    this.left = new MaxPriorityQueue();
    this.right = new MinPriorityQueue();
};

MedianFinder.prototype.addNum = function(num) {

    // Insert into the appropriate heap
    if (this.left.isEmpty() || num <= this.left.front().element) {
        this.left.enqueue(num);
    } else {
        this.right.enqueue(num);
    }

    // Balance the heaps
    if (this.left.size() > this.right.size() + 1) {
        this.right.enqueue(this.left.dequeue().element);
    } else if (this.right.size() > this.left.size()) {
        this.left.enqueue(this.right.dequeue().element);
    }
};

MedianFinder.prototype.findMedian = function() {

    // Odd number of elements
    if (this.left.size() > this.right.size()) {
        return this.left.front().element;
    }

    // Even number of elements
    return (
        this.left.front().element +
        this.right.front().element
    ) / 2;
};
