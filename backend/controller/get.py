from fastapi import APIRouter, HTTPException
import json
from typing import List
from model.models import TreeResponse
from database.db import DB

router = APIRouter()

@router.get("/", response_model=List[TreeResponse])
def get_trees():
    try:
        response = DB.get_trees()
        
        result = []
        for t in response.data:
            result.append({
                "id": str(t["id"]),
                "name": t["title"],
                "tree": json.loads(t["tree"])
            })
        return result
    except Exception as e:
        print(f"Detailed Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
