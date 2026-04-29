import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import type { TreeNode } from "./types/schema";

export function TagView({
  node,
  onChange,
  onDelete,
  isRoot = false,
  saveTree,
  deleteTree,
  isExisting,
}: {
  node: TreeNode;
  onChange: (updated: TreeNode) => void;
  onDelete?: () => void;
  isRoot?: boolean;
  saveTree?: () => void;
  deleteTree?: () => void;
  isExisting?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  const toggleExpanded = () => setIsExpanded(!isExpanded);

  const handleNameChange = (newName: string) => {
    onChange({ ...node, name: newName });
  };

  const handleDataChange = (newData: string) => {
    onChange({ ...node, data: newData });
  };

  const handleAddChild = () => {
    const childIndex = (node.children?.length ?? 0) + 1;
    const baseName = isRoot || node.name === "root" ? "" : `${node.name}-`;
    const newChildName = `${baseName}child${childIndex}`;

    const newChild: TreeNode = { id: uuidv4(), name: newChildName, data: "" };
    onChange({
      ...node,
      children: [...(node.children ?? []), newChild],
      data: undefined,
    });
  };

  const handleChildChange = (childId: string, updatedChild: TreeNode) => {
    onChange({
      ...node,
      children: node.children?.map((c) => (c.id === childId ? updatedChild : c)),
    });
  };

  const handleChildDelete = (childId: string) => {
    const remaining = node.children?.filter((c) => c.id !== childId) ?? [];
    if (remaining.length === 0) {
      onChange({ ...node, children: undefined, data: "" });
    } else {
      onChange({ ...node, children: remaining });
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border-b border-gray-200">
        <Button
          variant="ghost"
          size="sm"
          className="h-6 w-6 p-0 shrink-0"
          onClick={toggleExpanded}
        >
          {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </Button>
        <Input
          value={node.name}
          onChange={(e: any) => handleNameChange(e.target.value)}
          placeholder="Node name"
          className="h-8 text-sm font-medium"
        />
        <Button size="sm" variant="outline" onClick={handleAddChild} className="shrink-0 text-xs">
          + Add Child
        </Button>
        {isRoot && (
          <Button onClick={saveTree} className="shrink-0 text-xs h-8">
            {isExisting ? "Update" : "Export"}
          </Button>
        )}
        {isRoot && (
          <Button onClick={deleteTree} variant="destructive" className="shrink-0 text-xs h-8">
            Delete Schema
          </Button>
        )}
        {!isRoot && onDelete && (
          <Button size="sm" variant="destructive" onClick={onDelete} className="shrink-0 text-xs h-8">
            Delete
          </Button>
        )}
      </div>
      {isExpanded && (
        <div className="p-3">
          {hasChildren ? (
            <div className="flex flex-col gap-3 ml-2 pl-3 border-l-2 border-gray-200">
              {node.children!.map((child) => (
                <TagView
                  key={child.id}
                  node={child}
                  onChange={(updated) => handleChildChange(child.id, updated)}
                  onDelete={() => handleChildDelete(child.id)}
                />
              ))}
            </div>
          ) : (
            <Input
              value={node.data ?? ""}
              onChange={(e: any) => handleDataChange(e.target.value)}
              placeholder="Value"
              className="h-8 text-sm"
            />
          )}
        </div>
      )}
    </div>
  );
}
