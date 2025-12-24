import java.util.*;

public class BinarySearchTree {
    private Node root;

    public BinarySearchTree() {
        this.root = null;
    }

    // Insert a value into the BST
    public void insert(int value) {
        root = insertRec(root, value);
    }

    private Node insertRec(Node current, int value) {
        if (current == null) {
            return new Node(value);
        }

        if (value < current.value) {
            current.left = insertRec(current.left, value);
        } else if (value > current.value) {
            current.right = insertRec(current.right, value);
        }

        return current;
    }

    // Search for a value in the BST
    public boolean search(int value) {
        return searchRec(root, value);
    }

    private boolean searchRec(Node current, int value) {
        if (current == null) {
            return false;
        }

        if (value == current.value) {
            return true;
        }

        return value < current.value
            ? searchRec(current.left, value)
            : searchRec(current.right, value);
    }

    // Delete a value from the BST
    public void delete(int value) {
        root = deleteRec(root, value);
    }

    private Node deleteRec(Node current, int value) {
        if (current == null) {
            return null;
        }

        if (value == current.value) {
            // Node has no children
            if (current.left == null && current.right == null) {
                return null;
            }

            // Node has one child
            if (current.right == null) {
                return current.left;
            }

            if (current.left == null) {
                return current.right;
            }

            // Node has two children
            int smallestValue = findSmallestValue(current.right);
            current.value = smallestValue;
            current.right = deleteRec(current.right, smallestValue);
            return current;
        }

        if (value < current.value) {
            current.left = deleteRec(current.left, value);
            return current;
        }

        current.right = deleteRec(current.right, value);
        return current;
    }

    private int findSmallestValue(Node root) {
        return root.left == null ? root.value : findSmallestValue(root.left);
    }

    // Convert tree to JSON format for frontend visualization
    public String toJSON() {
        if (root == null) {
            return "null";
        }
        return nodeToJSON(root);
    }

    private String nodeToJSON(Node node) {
        if (node == null) {
            return "null";
        }

        StringBuilder json = new StringBuilder();
        json.append("{");
        json.append("\"value\":").append(node.value).append(",");
        json.append("\"left\":").append(nodeToJSON(node.left)).append(",");
        json.append("\"right\":").append(nodeToJSON(node.right));
        json.append("}");

        return json.toString();
    }

    // Traversal methods
    public List<Integer> inorderTraversal() {
        List<Integer> result = new ArrayList<>();
        inorderRec(root, result);
        return result;
    }

    private void inorderRec(Node node, List<Integer> result) {
        if (node != null) {
            inorderRec(node.left, result);
            result.add(node.value);
            inorderRec(node.right, result);
        }
    }

    public List<Integer> preorderTraversal() {
        List<Integer> result = new ArrayList<>();
        preorderRec(root, result);
        return result;
    }

    private void preorderRec(Node node, List<Integer> result) {
        if (node != null) {
            result.add(node.value);
            preorderRec(node.left, result);
            preorderRec(node.right, result);
        }
    }

    public List<Integer> postorderTraversal() {
        List<Integer> result = new ArrayList<>();
        postorderRec(root, result);
        return result;
    }

    private void postorderRec(Node node, List<Integer> result) {
        if (node != null) {
            postorderRec(node.left, result);
            postorderRec(node.right, result);
            result.add(node.value);
        }
    }

    // Get tree height
    public int getHeight() {
        return getHeightRec(root);
    }

    private int getHeightRec(Node node) {
        if (node == null) {
            return 0;
        }
        return 1 + Math.max(getHeightRec(node.left), getHeightRec(node.right));
    }
}
