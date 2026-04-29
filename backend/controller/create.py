from fastapi import APIRouter, HTTPException
import json
from model.models import TreeCreate, TreeResponse
from database.db import DB

router = APIRouter()

@router.post("/trees", response_model=TreeResponse)
def create_tree(tree_in: TreeCreate):
    try:
        print(tree_in)
        data = {
            "title": tree_in.name,
            "tree": json.dumps(tree_in.tree.model_dump())
        }
        
        response = DB.insert_tree(data)
        
        if len(response.data) == 0:
            raise HTTPException(status_code=400, detail="Failed to create tree")
            
        new_tree = response.data[0]
        return {
            "id": str(new_tree["id"]),
            "name": new_tree["title"],
            "tree": json.loads(new_tree["tree"])
        }
    except Exception as e:
        print(f"Detailed Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))