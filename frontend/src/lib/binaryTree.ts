import { api, TreeData } from "./api";

export interface TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
  x?: number;
  y?: number;
  isNew?: boolean;
  isFound?: boolean;
  isHighlighted?: boolean;
}

export class BinarySearchTree {
  root: TreeNode | null = null;

  constructor() {
    this.root = null;
  }

  // Insert a value via backend API
  async insert(value: number): Promise<boolean> {
    try {
      const result = await api.insert(value);
      if (result.success && result.tree) {
        this.root = this.convertApiTreeToNode(result.tree);
        this.markNodeAsNew(this.root, value);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Insert error:", error);
      throw error;
    }
  }

  // Delete a value via backend API
  async delete(value: number): Promise<boolean> {
    try {
      const result = await api.delete(value);
      if (result.success) {
        this.root = result.tree ? this.convertApiTreeToNode(result.tree) : null;
        return true;
      }
      return false;
    } catch (error) {
      console.error("Delete error:", error);
      throw error;
    }
  }

  // Search for a value via backend API and return the node
  async search(value: number): Promise<TreeNode | null> {
    try {
      const result = await api.search(value);
      if (result.success && result.found) {
        return this.findNode(this.root, value);
      }
      return null;
    } catch (error) {
      console.error("Search error:", error);
      throw error;
    }
  }

  // Clear the tree via backend API
  async clear(): Promise<void> {
    try {
      await api.clear();
      this.root = null;
    } catch (error) {
      console.error("Clear error:", error);
      throw error;
    }
  }

  // Convert backend TreeData to frontend TreeNode
  private convertApiTreeToNode(data: TreeData | null): TreeNode | null {
    if (!data) return null;

    return {
      value: data.value,
      left: this.convertApiTreeToNode(data.left),
      right: this.convertApiTreeToNode(data.right),
    };
  }

  // Find a node with a specific value
  private findNode(node: TreeNode | null, value: number): TreeNode | null {
    if (!node) return null;
    if (node.value === value) return node;
    if (value < node.value) return this.findNode(node.left, value);
    return this.findNode(node.right, value);
  }

  // Mark a node as new (for animation)
  private markNodeAsNew(node: TreeNode | null, value: number): void {
    if (!node) return;
    if (node.value === value) {
      node.isNew = true;
      return;
    }
    if (value < node.value) {
      this.markNodeAsNew(node.left, value);
    } else {
      this.markNodeAsNew(node.right, value);
    }
  }

  // Clear all highlighting
  clearHighlights(): void {
    this.clearNodeHighlights(this.root);
  }

  private clearNodeHighlights(node: TreeNode | null): void {
    if (!node) return;
    node.isNew = false;
    node.isFound = false;
    node.isHighlighted = false;
    this.clearNodeHighlights(node.left);
    this.clearNodeHighlights(node.right);
  }

  // Calculate positions for visualization and return nodes with edges
  getNodesWithPositions(): {
    nodes: TreeNode[];
    edges: { from: TreeNode; to: TreeNode }[];
  } {
    const nodes: TreeNode[] = [];
    const edges: { from: TreeNode; to: TreeNode }[] = [];

    if (!this.root) {
      return { nodes, edges };
    }

    // Calculate positions
    this.calculatePositions(this.root, 0, 0, 800);

    // Collect nodes and edges
    this.collectNodesAndEdges(this.root, nodes, edges);

    return { nodes, edges };
  }

  // Calculate x, y positions for each node
  private calculatePositions(
    node: TreeNode | null,
    depth: number,
    left: number,
    right: number
  ): void {
    if (!node) return;

    const x = (left + right) / 2;
    const y = depth * 100;

    node.x = x;
    node.y = y;

    const mid = (left + right) / 2;
    const halfWidth = (right - left) / 2;

    this.calculatePositions(node.left, depth + 1, left, mid);
    this.calculatePositions(node.right, depth + 1, mid, right);
  }

  // Collect all nodes and edges from the tree
  private collectNodesAndEdges(
    node: TreeNode | null,
    nodes: TreeNode[],
    edges: { from: TreeNode; to: TreeNode }[]
  ): void {
    if (!node) return;

    nodes.push(node);

    if (node.left) {
      edges.push({ from: node, to: node.left });
      this.collectNodesAndEdges(node.left, nodes, edges);
    }

    if (node.right) {
      edges.push({ from: node, to: node.right });
      this.collectNodesAndEdges(node.right, nodes, edges);
    }
  }
}
