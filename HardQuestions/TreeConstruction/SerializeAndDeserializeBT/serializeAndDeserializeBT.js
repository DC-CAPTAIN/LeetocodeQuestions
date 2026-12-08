// 297. Serialize and Deserialize Binary Tree

var serialize = function(root) {

    let result = [];

    function preorder(node) {

        if (node === null) {
            result.push("N");
            return;
        }

        result.push(String(node.val));

        preorder(node.left);
        preorder(node.right);
    }

    preorder(root);

    return result.join(",");
};


var deserialize = function(data) {

    let values = data.split(",");
    let index = 0;

    function buildTree() {

        let value = values[index++];

        if (value === "N") {
            return null;
        }

        let root = new TreeNode(Number(value));

        root.left = buildTree();
        root.right = buildTree();

        return root;
    }

    return buildTree();
};