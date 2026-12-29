// 721. Accounts Merge

var accountsMerge = function(accounts) {
    let parent = new Map();
    let rank = new Map();
    let emailToName = new Map();

    function find(email) {
        if (parent.get(email) !== email) {
            parent.set(email, find(parent.get(email)));
        }
        return parent.get(email);
    }

    function union(a, b) {
        let rootA = find(a);
        let rootB = find(b);

        if (rootA === rootB) return;

        if (rank.get(rootA) < rank.get(rootB)) {
            parent.set(rootA, rootB);
        } else if (rank.get(rootA) > rank.get(rootB)) {
            parent.set(rootB, rootA);
        } else {
            parent.set(rootB, rootA);
            rank.set(rootA, rank.get(rootA) + 1);
        }
    }

    for (let account of accounts) {
        let name = account[0];

        for (let i = 1; i < account.length; i++) {
            let email = account[i];

            if (!parent.has(email)) {
                parent.set(email, email);
                rank.set(email, 0);
            }

            emailToName.set(email, name);

            if (i > 1) {
                union(account[1], email);
            }
        }
    }

    let merged = new Map();

    for (let email of parent.keys()) {
        let root = find(email);

        if (!merged.has(root)) {
            merged.set(root, []);
        }

        merged.get(root).push(email);
    }

    let result = [];

    for (let emails of merged.values()) {
        emails.sort();

        let account = [emailToName.get(emails[0]), ...emails];
        result.push(account);
    }

    return result;
};