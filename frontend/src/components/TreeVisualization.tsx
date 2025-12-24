import { TreeNode } from "@/lib/binaryTree";
import { motion } from "framer-motion";

interface TreeVisualizationProps {
  nodes: TreeNode[];
  edges: { from: TreeNode; to: TreeNode }[];
}

const TreeVisualization = ({ nodes, edges }: TreeVisualizationProps) => {
  if (nodes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
        <div className="text-6xl mb-4 opacity-20">🌳</div>
        <p className="font-mono text-lg">Tree is empty</p>
        <p className="text-sm mt-2">Insert a value to begin</p>
      </div>
    );
  }

  // Calculate bounds for centering
  const minX = Math.min(...nodes.map((n) => n.x || 0));
  const maxX = Math.max(...nodes.map((n) => n.x || 0));
  const maxY = Math.max(...nodes.map((n) => n.y || 0));

  const width = maxX - minX + 200;
  const height = maxY + 150;
  const offsetX = -minX + 100;
  const offsetY = 60;

  return (
    <div className="w-full h-full overflow-auto flex items-start justify-center p-4">
      <svg
        width={Math.max(width, 400)}
        height={Math.max(height, 300)}
        className="overflow-visible"
      >
        {/* Edges */}
        {edges.map((edge, index) => {
          const fromX = (edge.from.x || 0) + offsetX;
          const fromY = (edge.from.y || 0) + offsetY;
          const toX = (edge.to.x || 0) + offsetX;
          const toY = (edge.to.y || 0) + offsetY;

          return (
            <motion.line
              key={`edge-${index}`}
              x1={fromX}
              y1={fromY + 24}
              x2={toX}
              y2={toY - 24}
              stroke="hsl(var(--edge-color))"
              strokeWidth={3}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const cx = (node.x || 0) + offsetX;
          const cy = (node.y || 0) + offsetY;

          let nodeClass = "fill-node stroke-node-border";
          let glowClass = "";

          if (node.isFound) {
            nodeClass = "fill-node stroke-node-found";
            glowClass = "node-found-glow";
          } else if (node.isHighlighted) {
            nodeClass = "fill-node stroke-node-highlight";
            glowClass = "node-highlight-glow";
          } else if (node.isNew) {
            glowClass = "animate-pulse-glow";
          }

          return (
            <motion.g
              key={`node-${node.value}`}
              initial={node.isNew ? { scale: 0, opacity: 0 } : false}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
            >
              {/* Glow effect */}
              <circle
                cx={cx}
                cy={cy}
                r={28}
                className={`${
                  node.isFound
                    ? "fill-node-found/25"
                    : node.isHighlighted
                    ? "fill-node-highlight/25"
                    : "fill-node-glow/15"
                }`}
                filter="blur(6px)"
              />

              {/* Main node circle */}
              <circle
                cx={cx}
                cy={cy}
                r={24}
                className={nodeClass}
                strokeWidth={3}
                style={{
                  filter:
                    node.isFound || node.isHighlighted || node.isNew
                      ? `drop-shadow(0 0 8px ${
                          node.isFound
                            ? "hsl(var(--node-found))"
                            : node.isHighlighted
                            ? "hsl(var(--node-highlight))"
                            : "hsl(var(--node-glow))"
                        })`
                      : "drop-shadow(0 0 5px hsl(var(--node-glow) / 0.4))",
                }}
              />

              {/* Value text */}
              <text
                x={cx}
                y={cy}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-foreground font-mono font-semibold text-sm select-none"
              >
                {node.value}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
};

export default TreeVisualization;
