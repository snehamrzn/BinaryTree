import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, Search, RotateCcw } from "lucide-react";

interface ControlPanelProps {
  onInsert: (value: number) => void;
  onDelete: (value: number) => void;
  onSearch: (value: number) => void;
  onClear: () => void;
  disabled?: boolean;
}

const ControlPanel = ({
  onInsert,
  onDelete,
  onSearch,
  onClear,
  disabled = false,
}: ControlPanelProps) => {
  const [insertValue, setInsertValue] = useState("");
  const [deleteValue, setDeleteValue] = useState("");
  const [searchValue, setSearchValue] = useState("");

  const handleInsert = () => {
    const value = parseInt(insertValue);
    if (!isNaN(value)) {
      onInsert(value);
      setInsertValue("");
    }
  };

  const handleDelete = () => {
    const value = parseInt(deleteValue);
    if (!isNaN(value)) {
      onDelete(value);
      setDeleteValue("");
    }
  };

  const handleSearch = () => {
    const value = parseInt(searchValue);
    if (!isNaN(value)) {
      onSearch(value);
      setSearchValue("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter") {
      action();
    }
  };

  return (
    <div className="glass-panel rounded-xl p-6 space-y-6">
      <h2 className="font-mono text-lg font-semibold text-primary">Controls</h2>

      {/* Insert */}
      <div className="space-y-2">
        <label className="text-sm text-white font-mono">Insert Node</label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Value"
            value={insertValue}
            onChange={(e) => setInsertValue(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, handleInsert)}
            disabled={disabled}
            className="font-mono bg-background/50"
          />
          <Button
            onClick={handleInsert}
            disabled={disabled || !insertValue}
            size="icon"
            className="shrink-0"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Delete */}
      <div className="space-y-2">
        <label className="text-sm text-white font-mono">Delete Node</label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Value"
            value={deleteValue}
            onChange={(e) => setDeleteValue(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, handleDelete)}
            disabled={disabled}
            className="font-mono bg-background/50"
          />
          <Button
            onClick={handleDelete}
            disabled={disabled || !deleteValue}
            size="icon"
            variant="destructive"
            className="shrink-0"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="space-y-2">
        <label
          className="text-sm text-white
         font-mono"
        >
          Search Node
        </label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Value"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, handleSearch)}
            disabled={disabled}
            className="font-mono bg-background/50"
          />
          <Button
            onClick={handleSearch}
            disabled={disabled || !searchValue}
            size="icon"
            variant="secondary"
            className="shrink-0"
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Clear */}
      <div className="pt-4 border-t border-border">
        <Button
          onClick={onClear}
          disabled={disabled}
          variant="outline"
          className="w-full font-mono"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Clear Tree
        </Button>
      </div>
    </div>
  );
};

export default ControlPanel;
