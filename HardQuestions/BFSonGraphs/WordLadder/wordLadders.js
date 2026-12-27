// 127. Word Ladder

var ladderLength = function(beginWord, endWord, wordList) {
    let words = new Set(wordList);

    if (!words.has(endWord)) return 0;

    let queue = [beginWord];
    let front = 0;

    let visited = new Set([beginWord]);
    let steps = 1;

    while (front < queue.length) {
        let size = queue.length - front;

        for (let i = 0; i < size; i++) {
            let word = queue[front++];

            if (word === endWord) return steps;

            let chars = word.split("");

            for (let j = 0; j < chars.length; j++) {
                let original = chars[j];

                for (let code = 97; code <= 122; code++) {
                    let ch = String.fromCharCode(code);

                    if (ch === original) continue;

                    chars[j] = ch;
                    let nextWord = chars.join("");

                    if (words.has(nextWord) && !visited.has(nextWord)) {
                        visited.add(nextWord);
                        queue.push(nextWord);
                    }
                }

                chars[j] = original;
            }
        }

        steps++;
    }

    return 0;
};