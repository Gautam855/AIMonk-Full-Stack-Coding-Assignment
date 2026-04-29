from fastapi import APIRouter, HTTPException
from database.db import DB

router = APIRouter()

@router.delete("/trees/{tree_id}")
def delete_tree(tree_id: str):
    try:
        response = DB.delete_tree(tree_id)
        if len(response.data) == 0:
            raise HTTPException(status_code=404, detail="Tree not found")
        return {"message": "Deleted successfully"}
    except Exception as e:
        print(f"Detailed Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
