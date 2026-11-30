
checks-round2.md:

1. The products are written in data.sql and saved in PostgreSQL. Then db.get_items gets the products from the database and Python sends them to Jinja2. Jinja2 puts the data inside the HTML page, and JavaScript makes the page interactive.
2. We use textContent so the user's greeting appears as text and not as HTML code. The base price is the price of the package, and the final price includes the extra 15 ₪ if gift wrapping is selected.
3. MAX_ITEMS limits how many products the server gets from the database. JavaScript only hides products on the page without removing them from the database. Testing with 2 showed that the server only sends two products.
4. They prevent duplicate products when the project runs again. If a product already exists, its information gets updated instead of adding it again.
5. Push uploads my changes to my branch on GitHub. A PR lets the teacher review my changes before merging them into the shared branch. The changes appear on the class website after the teacher approves and merges the PR and the deployment finishes.

## Tests

| Morning package without wrapping |80 ₪| ✔️
| Morning package with wrapping | 95 ₪ |✔️
| Birthday package with wrapping | 185 ₪ |✔️
| Greeting "מזל טוב" | 7/40 |  
| Empty greeting | ללא ברכה | ✔️
| More than 40 characters | Not allowed | ✔️
| Greeting containing `<b>` | Displayed as text | ✔️
| Refresh page | No duplicate products | ✔️
| Budget 100 | 1 product | ✔️
| Budget 110 | 2 products | ✔️
| Empty budget | 4 products | ✔️
| Negative budget | Error message, no old price | ✔️
| Browser Console | No errors | ✔️
| Homepage and team links | Still working | ✔️