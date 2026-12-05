# C4 Level 4: Code, entity classes

This level shows the two entity classes that map to database tables. They are the only domain
model in the repository. Task 1 to Task 3 have no entities. Their services return fixed data.

## Product entity (Task 4 Product API, table `products`)

Source: `Mid_Term/Task_4/src/products/entities/products.entity.ts`. The price is a PostgreSQL
decimal with 10 digits and 2 decimal places. A transformer turns the string that PostgreSQL
returns into a number.

```mermaid
classDiagram
    class Products {
        +int id
        +string name
        +string description
        +decimal price
        +int stock
        +string category
        +boolean isActive
        +Date createdAt
        +Date updatedAt
    }
```

| Column | Type and rule |
|--------|---------------|
| id | Generated primary key |
| name | Required text |
| description | Optional text (nullable) |
| price | Decimal, 10 digits, 2 decimal places |
| stock | Integer, default 0 |
| category | Required text |
| isActive | Boolean, default true |
| createdAt, updatedAt | Set by TypeORM on insert and on update |

The entity has no relations to other entities.

## Faculty entity (Faculty API, table `faculties`)

Source: `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/entities/faculty.entity.ts`.
The id is the primary key. It is set by the client, not generated.

```mermaid
classDiagram
    class Faculty {
        +string id
        +string name
        +string expertise
        +int noOfPublication
    }
```

| Column | Type and rule |
|--------|---------------|
| id | Primary key, varchar up to 50 characters, set by the client |
| name | varchar up to 100 characters |
| expertise | varchar up to 100 characters |
| noOfPublication | Integer, default 0 |

The entity has no relations to other entities.

## Not applicable

No Level 4 diagram for the Task 2 course DTOs or the Task 3 classes: they have no persistence and
are shown on [03-component.md](03-component.md).

**Evidence:** `Mid_Term/Task_4/src/products/entities/products.entity.ts`, `Mid_Term/Class_Task_Mid_Wed_04_Online/faculty_management_system/src/faculties/entities/faculty.entity.ts`
