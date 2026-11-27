from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    pass


# ORM mapping: describes the EXISTING table from database/schema.sql.
# SQLAlchemy never creates or migrates it (there is no create_all anywhere).
# The attribute names are the snake_case column names, the camelCase JSON names
# are produced by the Pydantic schemas (see schemas.py).
class Task(Base):
    __tablename__ = "tasks"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str]
    description_short: Mapped[str | None]
    description_long: Mapped[str | None]
    status: Mapped[str]
    priority: Mapped[str]
    date_created: Mapped[str]
    due_date: Mapped[str | None]
