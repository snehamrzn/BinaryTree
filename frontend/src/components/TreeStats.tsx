import { TreeNode } from "@/lib/binaryTree";

interface TreeStatsProps {
  root: TreeNode | null;
}

const TreeStats = ({ root }: TreeStatsProps) => {
  const getHeight = (node: TreeNode | null): number => {
    if (!node) return 0;
    return 1 + Math.max(getHeight(node.left), getHeight(node.right));
  };

  const getNodeCount = (node: TreeNode | null): number => {
    if (!node) return 0;
    return 1 + getNodeCount(node.left) + getNodeCount(node.right);
  };

  const getMinValue = (node: TreeNode | null): number | null => {
    if (!node) return null;
    while (node.left) node = node.left;
    return node.value;
  };

  const getMaxValue = (node: TreeNode | null): number | null => {
    if (!node) return null;
    while (node.right) node = node.right;
    return node.value;
  };

  const height = getHeight(root);
  const nodeCount = getNodeCount(root);
  const minValue = getMinValue(root);
  const maxValue = getMaxValue(root);

  const stats = [
    { label: "Nodes", value: nodeCount },
    { label: "Height", value: height },
    { label: "Min", value: minValue ?? "-" },
    { label: "Max", value: maxValue ?? "-" },
  ];

  return (
    <div className="glass-panel rounded-xl p-6">
      <h2 className="font-mono text-lg font-semibold text-primary mb-4">
        Statistics
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-2xl font-mono font-bold text-foreground">
              {stat.value}
            </div>
            <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TreeStats;
