from django.db import models


# ORM mapping: describes the EXISTING table from database/schema.sql.
# managed = False means Django never creates, alters or migrates it.
# Dates are plain text columns, the database stores ISO strings and so does the API.
class Task(models.Model):
    title = models.TextField()
    description_short = models.TextField(null=True)
    description_long = models.TextField(null=True)
    status = models.TextField(default="new")
    priority = models.TextField()
    date_created = models.TextField()
    due_date = models.TextField(null=True)

    class Meta:
        db_table = "tasks"
        managed = False