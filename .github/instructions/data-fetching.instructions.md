----
description: Read this file to learn about how to fetch data in this project.
----
# Data Fetching Instructions

## 1. Use Server Components for Data Fetching
In this project ALWAYS use Server Components to fetch data. NEVER use Client Components to fetch data.

## 2. Data Fetching methods
ALWAYS use the helper functions provided in the /data directory to fetch data. NEVER fetch data directly in the components.

ALL helper functions in the /data directory should use Drizzle ORM to fetch data from the database. NEVER use raw SQL queries or other methods to fetch data.