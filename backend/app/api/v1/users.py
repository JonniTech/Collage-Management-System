from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.api import deps
from app.models.user import User
from app.schemas.user import User as UserSchema, UserUpdate, UserCreate
from app.utils.access_control import AccessControl

router = APIRouter()

@router.get("/me", response_model=UserSchema)
async def read_user_me(
    current_user: User = Depends(deps.get_current_active_user),
):
    return await User.get(id=current_user.id).prefetch_related("department")

@router.put("/me", response_model=UserSchema)
async def update_user_me(
    user_in: UserUpdate,
    current_user: User = Depends(deps.get_current_active_user),
):
    if user_in.email:
        existing_user = await User.get_or_none(email=user_in.email)
        if existing_user and existing_user.id != current_user.id:
            raise HTTPException(status_code=400, detail="Email already registered")
    
    # Update fields
    update_data = user_in.model_dump(exclude_unset=True)
    if "password" in update_data:
        from app.auth.auth_service import get_password_hash
        update_data["hashed_password"] = get_password_hash(update_data.pop("password"))
    
    current_user.update_from_dict(update_data)
    await current_user.save()
    return await User.get(id=current_user.id).prefetch_related("department")

@router.get("/", response_model=List[UserSchema])
async def read_users(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user),
):
    queryset = AccessControl.scope_queryset(User, current_user)
    return await queryset.offset(skip).limit(limit).prefetch_related("department")

@router.post("/", response_model=UserSchema)
async def create_user(
    user_in: UserCreate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    existing_user = await User.get_or_none(email=user_in.email)
    if existing_user:
        raise HTTPException(status_code=400, detail="User already exists")
    
    from app.auth.auth_service import get_password_hash
    user_data = user_in.model_dump()
    user_data["hashed_password"] = get_password_hash(user_data.pop("password"))
    
    user = await User.create(**user_data)
    
    # Notify admins about new user
    from app.realtime.websocket import manager
    import json
    await manager.broadcast(json.dumps({
        "type": "new_user",
        "data": {
            "id": str(user.id),
            "full_name": user.full_name,
            "role": user.role,
            "time": "Just now"
        }
    }))
    
    return await User.get(id=user.id).prefetch_related("department")

@router.put("/{user_id}", response_model=UserSchema)
async def update_user(
    user_id: str,
    user_in: UserUpdate,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    user = await User.get_or_none(id=user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    update_data = user_in.model_dump(exclude_unset=True)
    if "password" in update_data:
        from app.auth.auth_service import get_password_hash
        update_data["hashed_password"] = get_password_hash(update_data.pop("password"))
    
    user.update_from_dict(update_data)
    await user.save()
    return await User.get(id=user.id).prefetch_related("department")

@router.delete("/{user_id}")
async def delete_user(
    user_id: str,
    current_user: User = Depends(deps.get_current_active_superuser),
):
    user = await User.get_or_none(id=user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    await user.delete()
    return {"message": "User deleted successfully"}
