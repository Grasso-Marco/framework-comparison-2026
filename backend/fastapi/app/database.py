from collections.abc import Iterator
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

# backend/fastapi/app/database.py -> database/tasks.db at the project root
DATABASE_FILE = Path(__file__).resolve().parents[3] / "database" / "tasks.db"

engine = create_engine(f"sqlite:///{DATABASE_FILE}")
SessionLocal = sessionmaker(engine)


# Dependency injection: FastAPI calls this for every request that declares
# `Depends(get_db)` and closes the session afterwards.
def get_db() -> Iterator[Session]:
    with SessionLocal() as session:
        yield session
