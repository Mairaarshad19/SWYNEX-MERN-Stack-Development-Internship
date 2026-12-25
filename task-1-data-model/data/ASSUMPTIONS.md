# Input notes (written before modelling)

All data here is synthetic practice data supplied by SWYNEX. 24 records, 5 fields.
`mock-input.json` holds the same records as `practice-data.csv`.

Assumptions:
- `listing_id` is unique text in the form `LISTING-0001`.
- `price` must be greater than 0. The currency is not given.
- `status` is one of `open`, `pending`, `closed` (the only values in the data).
- Missing values are rejected, never filled in.
