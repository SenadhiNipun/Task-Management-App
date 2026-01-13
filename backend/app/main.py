from fastapi import FastAPI, HTTPException
from app.db import tasks_collection
from app.models.task import TaskInDB, TaskCreate
from datetime import datetime
from bson import ObjectId
from fastapi import Query
import re
from fastapi.middleware.cors import CORSMiddleware

<<<<<<< HEAD



=======
from fastapi.middleware.cors import CORSMiddleware
>>>>>>> main

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
<<<<<<< HEAD
=======
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)



app.add_middleware(
    CORSMiddleware,
>>>>>>> main
    allow_origins=["*"],   # allow frontend access (OK for learning)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



def fix_task(task: dict) -> dict:
    """
    MongoDB stores id as _id (ObjectId).
    This function converts it into a normal string field called 'id'.
    """
    task["id"] = str(task["_id"])
    del task["_id"]
    if "created_at" not in task:
        task["created_at"] = datetime.utcnow().isoformat()
    return task


@app.get("/api/tasks", response_model=list[TaskInDB])
async def get_all_tasks():
    tasks = await tasks_collection.find().to_list(100)
    return [fix_task(t) for t in tasks]

@app.post("/api/tasks", response_model=TaskInDB)
async def create_task(task: TaskCreate):
    task_dict = task.model_dump()
    task_dict["created_at"] = datetime.utcnow().isoformat()

    result = await tasks_collection.insert_one(task_dict)
    new_task = await tasks_collection.find_one({"_id": result.inserted_id})

    return fix_task(new_task)

@app.put("/api/tasks/update/{task_id}", response_model=TaskCreate)
async def update_task(task: TaskCreate, task_id:str):
    try:
        obj_id = ObjectId(task_id)
    except:
        raise HTTPException(status_code=400, detail="Invalid task id format")
    
    update_data = task.model_dump()

    result = await tasks_collection.update_one(
        {"_id": obj_id},
        {"$set": update_data}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")
    updated_task = await tasks_collection.find_one({"_id": obj_id})
    return fix_task(updated_task)





@app.put("/api/tasks/{task_id}", response_model=TaskInDB)
async def update_task(task_id: str, task: TaskCreate):
    # 1) convert string id -> ObjectId
    try:
        obj_id = ObjectId(task_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid task id format")

    # 2) pydantic -> dict
    update_data = task.model_dump()

    # 3) update in MongoDB
    result = await tasks_collection.update_one(
        {"_id": obj_id},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")

    updated_task = await tasks_collection.find_one({"_id": obj_id})
    return fix_task(updated_task)








@app.get("/api/tasks/search", response_model=list[TaskInDB])
async def search_tasks(q: str = Query(..., min_length=1)):
    # Make search case-insensitive and safe
    safe_q = re.escape(q)

    tasks = await tasks_collection.find(
        {
            "$or": [
                {"title": {"$regex": safe_q, "$options": "i"}},
                {"status": {"$regex": safe_q, "$options": "i"}},
            ]
        }
    ).to_list(100)

    return [fix_task(t) for t in tasks]



@app.get("/api/tasks/{id}", response_model=TaskInDB)
async def get_task_by_id(id: str):
    try:
        task = await tasks_collection.find_one({"_id": ObjectId(id)})
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid task id format")

    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    return fix_task(task)


@app.delete("/api/tasks/{task_id}")
async def delete_task(task_id: str):
    # 1) Validate ObjectId format
    try:
        obj_id = ObjectId(task_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid task id format")

    # 2) Delete from MongoDB
    result = await tasks_collection.delete_one({"_id": obj_id})

    # 3) If nothing deleted, task not found
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")

    # 4) Return success message
    return {"message": "Task deleted successfully", "_id": task_id}






