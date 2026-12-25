# Task 1: Data model for a service marketplace

## The problem

We got 24 marketplace listings in a CSV file. Each has an ID, provider, category, price and status.

A CSV accepts anything: an empty price, a negative price, a status like "sold", or the same ID twice. The job was to design how this data should be stored, and to stop bad records from getting in.

## How I solved it

I used MongoDB with Mongoose and split the data into three collections.

![Data model](diagram/data-model.png)

One provider can have many listings, and one category can have many listings. The editable diagram is in `diagram/data-model.drawio`.

## Rules for a listing

| Field | Rule |
|---|---|
| `listing_id` | required, unique, like `LISTING-0001` |
| `provider` | required, points to a provider |
| `category` | required, points to a category |
| `price` | required, more than 0 |
| `status` | required: `open`, `pending` or `closed` |

Extra fields that are not in the model are rejected.

## Why I chose this

- **Separate providers and categories:** "Provider C" is stored once, so renaming it means changing one document.
- **Mongoose:** MongoDB accepts almost any document by default. Mongoose lets me write the rules in code.
- **Keeping `listing_id`:** MongoDB makes its own `_id`, but the original ID lets me match a record back to the CSV.
- **Unique index:** the database itself blocks duplicate IDs.
- **No default values:** a missing price is an error. Filling in 0 would hide the problem.

## From input to output

1. `data/practice-data.csv` is the original file and is never edited.
2. `scripts/import.js` reads each row and creates its provider and category if needed.
3. Mongoose checks the listing and saves it.

Result: 24 listings, 3 providers and 4 categories.

## Run it

Needs Node.js 20+ and MongoDB running on your computer.

```bash
npm install
npm run import   # load the CSV (clears these 3 collections first)
npm test         # run the validation cases
```

## Testing

| Test | Input | Expected | Observed |
|---|---|---|---|
| T01 | valid listing | saved | saved |
| T02 | missing price | rejected | rejected |
| T03 | price -5 | rejected | rejected |
| T04 | status "sold" | rejected | rejected |
| T05 | duplicate ID | rejected | rejected |

Proof: [test log](evidence/test-log.txt), [import log](evidence/import-log.txt), [results CSV](evidence/validation-results.csv). Tested on MongoDB 8.0.

## Assumptions and limitations

- Assumptions about the input are in [data/ASSUMPTIONS.md](data/ASSUMPTIONS.md).
- The data has no users, bookings or payments, so they are not modelled.
- Currency is not stored.
- The rules live in Mongoose (the unique index is in MongoDB), so writing straight to the database can skip them. MongoDB also does not check that a provider or category still exists.
