from pydantic import BaseModel
from typing import Optional, List

class TreeElement(BaseModel):
    id: str
    name: str
    data: Optional[str] = None
    children: Optional[List['TreeElement']] = None

class TreeCreate(BaseModel):
    id: str
    name: str
    tree: TreeElement

class TreeResponse(BaseModel):
    id: str
    name: str
    tree: dict