from fastapi import APIRouter, HTTPException
import json
from model.models import TreeCreate, TreeResponse
from database.db import DB

router = APIRouter()

@router.put("/trees/{tree_id}", response_model=TreeResponse)
def update_tree(tree_id: str, tree_in: TreeCreate):
    data = {
        "title": tree_in.name,
        "tree": json.dumps(tree_in.tree.model_dump())
    }

    response = DB.update_tree(tree_id, data)
    
    if len(response.data) == 0:
        raise HTTPException(status_code=404, detail="Tree not found")
        
    updated_tree = response.data[0]
    return {
        "id": str(updated_tree["id"]),
        "name": updated_tree["title"],
        "tree": json.loads(updated_tree["tree"])
    }
