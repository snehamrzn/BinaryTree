import { useState, useCallback, useMemo } from "react";
import { BinarySearchTree } from "@/lib/binaryTree";
import TreeVisualization from "@/components/TreeVisualization";
import ControlPanel from "@/components/ControlPanel";
import TreeStats from "@/components/TreeStats";
import { toast } from "sonner";
import { GitBranch } from "lucide-react";

const Index = () => {
  const [tree, setTree] = useState<BinarySearchTree>(
    () => new BinarySearchTree()
  );
  const [updateTrigger, setUpdateTrigger] = useState(0);

  const forceUpdate = useCallback(() => {
    setUpdateTrigger((prev) => prev + 1);
  }, []);

  const handleInsert = useCallback(
    async (value: number) => {
      try {
        tree.clearHighlights();
        const result = await tree.insert(value);
        if (result) {
          toast.success(`Inserted ${value}`, {
            description: "Node added to the tree",
          });
          forceUpdate();

          // Clear the "new" highlight after animation
          setTimeout(() => {
            tree.clearHighlights();
            forceUpdate();
          }, 1500);
        } else {
          toast.error(`Value ${value} already exists`, {
            description: "Duplicate values are not allowed",
          });
        }
      } catch (error) {
        toast.error("Failed to insert", {
          description: "Could not connect to backend server",
        });
        console.error(error);
      }
    },
    [tree, forceUpdate]
  );

  const handleDelete = useCallback(
    async (value: number) => {
      try {
        tree.clearHighlights();
        const nodeExists = await tree.search(value);
        if (nodeExists) {
          await tree.delete(value);
          toast.success(`Deleted ${value}`, {
            description: "Node removed from the tree",
          });
        } else {
          toast.error(`Value ${value} not found`, {
            description: "Cannot delete non-existent node",
          });
        }
        forceUpdate();
      } catch (error) {
        toast.error("Failed to delete", {
          description: "Could not connect to backend server",
        });
        console.error(error);
      }
    },
    [tree, forceUpdate]
  );

  const handleSearch = useCallback(
    async (value: number) => {
      try {
        tree.clearHighlights();
        const found = await tree.search(value);
        if (found) {
          found.isFound = true;
          toast.success(`Found ${value}`, {
            description: "Node highlighted in green",
          });
          forceUpdate();

          // Clear highlight after a while
          setTimeout(() => {
            tree.clearHighlights();
            forceUpdate();
          }, 2000);
        } else {
          toast.error(`Value ${value} not found`, {
            description: "Node does not exist in the tree",
          });
        }
      } catch (error) {
        toast.error("Failed to search", {
          description: "Could not connect to backend server",
        });
        console.error(error);
      }
    },
    [tree, forceUpdate]
  );

  const handleClear = useCallback(async () => {
    try {
      await tree.clear();
      toast.success("Tree cleared", {
        description: "All nodes have been removed",
      });
      forceUpdate();
    } catch (error) {
      toast.error("Failed to clear", {
        description: "Could not connect to backend server",
      });
      console.error(error);
    }
  }, [tree, forceUpdate]);

  const { nodes, edges } = useMemo(() => {
    // updateTrigger dependency ensures recalculation
    return tree.getNodesWithPositions();
  }, [tree, updateTrigger]);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <GitBranch className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold font-mono text-foreground">
              Binary Tree
              <span className="text-primary"> Visualizer</span>
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <aside className="w-full lg:w-80 shrink-0 space-y-6">
          <ControlPanel
            onInsert={handleInsert}
            onDelete={handleDelete}
            onSearch={handleSearch}
            onClear={handleClear}
          />
          <TreeStats root={tree.root} />
        </aside>

        {/* Visualization Area */}
        <main className="flex-1 glass-panel rounded-xl min-h-[500px] lg:min-h-[600px]">
          <TreeVisualization nodes={nodes} edges={edges} />
        </main>
      </div>

      {/* Footer hint */}
      <footer className="mt-8 text-center text-sm text-muted-foreground font-mono">
        <p></p>
      </footer>
    </div>
  );
};

export default Index;
