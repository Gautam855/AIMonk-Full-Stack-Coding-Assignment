import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from "uuid";

import type { TreeNode } from './types/schema';
import { TagView } from './TagView';
import { axiosInstance } from './Hooks/AxiosInstance';
import { Button } from './components/ui/button';

export interface SchemaState {
  schemaId: string;
  isExisting: boolean;
  tree: TreeNode;
}

function App() {
  const [schemas, setSchemas] = useState<SchemaState[]>([]);

  useEffect(() => {
    const fetchTrees = async () => {
      try {
        const response = await axiosInstance.get("/");
        if (response.data?.length > 0) {
          const loadedSchemas = response.data.map((dbTree: any) => ({
            schemaId: dbTree.id,
            isExisting: true,
            tree: dbTree.tree,
          }));
          setSchemas(loadedSchemas);
        } else {
          setSchemas([{
            schemaId: "",
            isExisting: false,
            tree: { id: uuidv4(), name: "root" },
          }]);
        }
      } catch (error) {
        console.error("Failed to fetch trees:", error);
      }
    };
    fetchTrees();
  }, []);

  const handleTreeChange = (index: number, updatedTree: TreeNode) => {
    const newSchemas = [...schemas];
    newSchemas[index].tree = updatedTree;
    setSchemas(newSchemas);
  };

  const saveSchema = async (index: number) => {
    const targetSchema = schemas[index];
    try {
      if (targetSchema.isExisting && targetSchema.schemaId) {
        await axiosInstance.put(`/trees/${targetSchema.schemaId}`, {
          id: targetSchema.schemaId,
          name: targetSchema.tree.name,
          tree: targetSchema.tree,
        });
      } else {
        const newSchemaId = uuidv4();
        await axiosInstance.post("/trees", {
          id: newSchemaId,
          name: targetSchema.tree.name,
          tree: targetSchema.tree,
        });


        const newSchemas = [...schemas];
        newSchemas[index].schemaId = newSchemaId;
        newSchemas[index].isExisting = true;
        setSchemas(newSchemas);
      }
      alert("Successfully saved to database!");
    } catch (error) {
      console.error("Failed to save tree:", error);
      alert("Failed to save to database");
    }
  };

  const deleteSchema = async (index: number) => {
    const targetSchema = schemas[index];
    if (targetSchema.isExisting && targetSchema.schemaId) {
      try {
        await axiosInstance.delete(`/trees/${targetSchema.schemaId}`);
        alert("Successfully deleted from database!");
      } catch (error) {
        console.error("Failed to delete tree:", error);
        alert("Failed to delete from database");
        return;
      }
    }

    // Remove from UI
    const newSchemas = schemas.filter((_, i) => i !== index);
    setSchemas(newSchemas);
  };

  function toCleanJson(node: TreeNode): any {
    if (node.children && node.children.length > 0) {
      return {
        name: node.name,
        children: node.children.map(toCleanJson),
      };
    }
    return {
      name: node.name,
      data: node.data ?? "",
    };
  }

  const createNewTree = () => {
    setSchemas([
      {
        schemaId: "",
        isExisting: false,
        tree: { id: uuidv4(), name: "root" },
      },
      ...schemas,
    ]);
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50/50">
      <div className="flex items-center justify-between mb-8 max-w-full mx-auto">
        <h2 className="text-2xl font-bold text-gray-800">Tree Builder</h2>
        <Button onClick={createNewTree} variant="default" className="shadow-sm">
          + Create New Schema
        </Button>
      </div>

      <div className="flex flex-col gap-8 max-w-full mx-auto">
        {schemas.map((s, index) => (
          <div
            key={s.schemaId || `schema-${index}`}
            className="grid grid-cols-2 gap-8 bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
          >

            <div className="flex flex-col">
              <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">
                Editor: {s.tree.name || "root"}
              </h3>
              <TagView
                node={s.tree}
                onChange={(updatedTree) => handleTreeChange(index, updatedTree)}
                isRoot
                saveTree={() => saveSchema(index)}
                deleteTree={() => deleteSchema(index)}
                isExisting={s.isExisting}
              />
            </div>


            <div className="flex flex-col border-l pl-8 border-gray-100">
              <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">
                Live Preview
              </h3>
              <pre className="bg-gray-50 p-4 rounded-lg overflow-auto text-sm border border-gray-100 flex-grow text-gray-700 font-mono">
                {JSON.stringify(toCleanJson(s.tree), null, 2)}
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
