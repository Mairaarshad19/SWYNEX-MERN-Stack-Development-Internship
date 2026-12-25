# Task 1: Data model for a service marketplace

Data model for marketplace listings, built with MongoDB and Mongoose. All data is synthetic.

## Schema

```mermaid
erDiagram
  PROVIDER ||--o{ LISTING : offers
  CATEGORY ||--o{ LISTING : groups
  PROVIDER { string name "unique" }
  CATEGORY { string name "unique" }
  LISTING {
    string listing_id "unique, LISTING-0000"
    objectId provider
    objectId category
    number price "greater than 0"
    string status "open, pending, closed"
  }
```

All listing fields are required. Unknown fields are rejected.

## Run it

You need Node.js 20+ and MongoDB running locally.

```bash
npm install
npm run import   # data/practice-data.csv -> MongoDB (clears these 3 collections first)
npm test         # 5 validation cases
```

## Workflow

`data/practice-data.csv` → `scripts/import.js` → Mongoose validation → `providers`, `categories`, `listings`

The CSV is never edited. Names of providers and categories become separate documents, and listings point to them by ID.

## Decisions

- Providers and categories have their own collections, so a name is stored once.
- `listing_id` is kept from the source data next to MongoDB's `_id`.
- `createdAt` and `updatedAt` are added automatically.
- Assumptions are listed in [data/ASSUMPTIONS.md](data/ASSUMPTIONS.md).

## Evidence

[Import log](evidence/import-log.txt), [test log](evidence/test-log.txt), [results table](evidence/validation-results.csv). Tested with MongoDB 8.0.

## Limitations

- No users, bookings, payments or reviews: the input only describes listings.
- Currency is not stored.
- MongoDB does not enforce references, and the rules live in Mongoose, so direct database writes skip them.
