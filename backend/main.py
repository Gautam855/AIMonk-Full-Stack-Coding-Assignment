from fastapi import FastAPI
from middleware.cors import setup_cors
from controller.create import router as create_router
from controller.get import router as get_router
from controller.update import router as update_router
from controller.delete import router as delete_router

app = FastAPI(title="TreeArchitect Supabase API")

setup_cors(app)
app.include_router(get_router)
app.include_router(create_router)
app.include_router(update_router)
app.include_router(delete_router)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
