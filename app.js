// SQLQuest Application Core Logic & Dashboard Router (39 interactive lessons across 5 courses!)

// 1. Comprehensive Seed Database Definitions
const SEED_DATA = {
    purchases: [
        { id: 1, name: 'T-shirt', price: 1000, category: 'Clothing', purchased_at: '2025-05-01', character_name: 'Ken the Ninja' },
        { id: 2, name: 'Coffee', price: 300, category: 'Food', purchased_at: '2025-05-02', character_name: 'Ken the Ninja' },
        { id: 3, name: 'Burger', price: 500, category: 'Food', purchased_at: '2025-05-03', character_name: 'Ken the Ninja' },
        { id: 4, name: 'Jeans', price: 4000, category: 'Clothing', purchased_at: '2025-05-04', character_name: 'Sato' },
        { id: 5, name: 'Sneakers', price: 8000, category: 'Clothing', purchased_at: '2025-05-05', character_name: 'Ken the Ninja' },
        { id: 6, name: 'Laptop', price: 95000, category: 'Electronics', purchased_at: '2025-05-08', character_name: 'Master White' },
        { id: 7, name: 'Coffee', price: 300, category: 'Food', purchased_at: '2025-05-10', character_name: 'Sato' },
        { id: 8, name: 'Sticker', price: null, category: 'Sundries', purchased_at: '2025-05-12', character_name: 'Sato' }, // NULL Price
        { id: 9, name: 'Orange Juice', price: 200, category: 'Food', purchased_at: '2025-05-14', character_name: 'Baby Ninja' },
        { id: 10, name: 'Mechanical Keyboard', price: 12000, category: 'Electronics', purchased_at: '2025-05-15', character_name: 'Ken the Ninja' },
        { id: 11, name: 'Whiteboard', price: 5000, category: 'Sundries', purchased_at: '2025-05-16', character_name: 'Master White' },
        { id: 12, name: 'Notebook', price: 400, category: 'Sundries', purchased_at: '2025-05-17', character_name: 'Baby Ninja' },
        { id: 13, name: 'Tote Bag', price: null, category: 'Clothing', purchased_at: '2025-05-18', character_name: 'Baby Ninja' } // NULL Price
    ],
    countries: [
        { id: 1, name: 'USA' },
        { id: 2, name: 'Japan' },
        { id: 3, name: 'UK' },
        { id: 4, name: 'France' }
    ],
    teams: [
        { id: 1, name: 'Red Warriors' },
        { id: 2, name: 'Blue Eagles' },
        { id: 3, name: 'Green Hawks' }
    ],
    players: [
        { id: 1, name: 'Michael Jordan', height: 198, weight: 98, country_id: 1, team_id: 1 },
        { id: 2, name: 'LeBron James', height: 206, weight: 113, country_id: 1, team_id: 2 },
        { id: 3, name: 'Yuta Watanabe', height: 203, weight: 97, country_id: 2, team_id: 2 },
        { id: 4, name: 'Rui Hachimura', height: 203, weight: 104, country_id: 2, team_id: 1 },
        { id: 5, name: 'Luol Deng', height: 206, weight: 100, country_id: 3, team_id: null }, // NULL team_id for outer join
        { id: 6, name: 'Tony Parker', height: 188, weight: 84, country_id: 4, team_id: 3 },
        { id: 7, name: 'Yao Ming', height: 229, weight: 141, country_id: 2, team_id: null } // NULL team_id
    ],
    users: [
        { id: 1, name: 'Alice Smith', email: 'alice@gmail.com', age: 28, gender: 'female', country: 'USA', joined_date: '2025-01-10' },
        { id: 2, name: 'Bob Jones', email: 'bob@yahoo.com', age: 34, gender: 'male', country: 'Canada', joined_date: '2025-02-14' },
        { id: 3, name: 'Charlie Brown', email: 'charlie@gmail.com', age: 22, gender: 'male', country: 'USA', joined_date: '2025-03-01' },
        { id: 4, name: 'Diana Prince', email: 'diana@amazon.com', age: 31, gender: 'female', country: 'UK', joined_date: '2025-03-12' },
        { id: 5, name: 'Evan Wright', email: 'evan@outlook.com', age: 45, gender: 'male', country: 'Australia', joined_date: '2025-04-05' },
        { id: 6, name: 'Fiona Gallagher', email: 'fiona@gmail.com', age: 25, gender: 'female', country: 'USA', joined_date: '2025-04-18' },
        { id: 7, name: 'George Miller', email: 'george@hotmail.com', age: 52, gender: 'male', country: 'UK', joined_date: '2025-05-22' }
    ],
    items: [
        { id: 1, name: 'White T-shirt', price: 1500, gender: 'male' },
        { id: 2, name: 'Floral Dress', price: 4000, gender: 'female' },
        { id: 3, name: 'Leather Jacket', price: 12000, gender: 'unisex' },
        { id: 4, name: 'Denim Pants', price: 5000, gender: 'male' },
        { id: 5, name: 'Wool Coat', price: 15000, gender: 'female' },
        { id: 6, name: 'Canvas Shoes', price: 3500, gender: 'unisex' }
    ],
    sales_records: [
        { id: 1, item_id: 1, purchased_at: '2025-05-01' },
        { id: 2, item_id: 2, purchased_at: '2025-05-01' },
        { id: 3, item_id: 1, purchased_at: '2025-05-02' },
        { id: 4, item_id: 3, purchased_at: '2025-05-02' },
        { id: 5, item_id: 4, purchased_at: '2025-05-03' },
        { id: 6, item_id: 2, purchased_at: '2025-05-03' },
        { id: 7, item_id: 5, purchased_at: '2025-05-04' },
        { id: 8, item_id: 6, purchased_at: '2025-05-04' }
    ],
    employees: [
        { id: 1, name: 'Alice Smith', role: 'CEO', manager_id: null },
        { id: 2, name: 'Bob Jones', role: 'Engineering Manager', manager_id: 1 },
        { id: 3, name: 'Charlie Brown', role: 'Senior Engineer', manager_id: 2 },
        { id: 4, name: 'Diana Prince', role: 'Product Manager', manager_id: 1 },
        { id: 5, name: 'Evan Wright', role: 'Junior Engineer', manager_id: 2 }
    ]
};

// 2. Complete interactive curriculum database (39 Lessons total!)
const CURRICULUM = [
    // ==========================================
    // ============= SQL I COURSE =============
    // ==========================================
    {
        id: 1, course: "SQL_I", chapter: "1. Getting Data", title: "What is a Database?", level: "L1: Getting Data", category: "SQL I",
        slides: [
            { title: "What is a Database?", description: "Think of a database like a digital office <strong>file cabinet</strong>! Instead of sheets of paper, a database stores data inside <strong>tables</strong>, which look like grids or spreadsheets. A table consists of vertical <strong>columns</strong> (representing parameters like name, price) and horizontal <strong>rows</strong> (representing individual records like Coffee, Jeans).", bullets: ["Columns represent the type of details being stored (e.g. name, price).", "Rows represent each actual record (e.g. Ken's Coffee).", "To open the cabinet and get data out, we write a <strong>query</strong> (a simple instruction)."] },
            { title: "SELECTing all columns", description: "The most basic SQL command is `SELECT`. Think of `SELECT` like pointing a <strong>flashlight</strong> at the vertical columns you want to view, and `FROM` like choosing which <strong>file cabinet drawer</strong> (table) you are opening!", code: `<span class="keyword">SELECT</span> * <span class="keyword">FROM</span> <span class="table">table_name</span>;`, bullets: ["`SELECT` tells the database which columns you want to see.", "`*` is a wildcard symbol that means 'shine the flashlight on <strong>all columns</strong>'.", "`FROM table_name` defines which table to open and search.", "⚠️ <strong>Interview Gotcha</strong>: Always end your SQL queries with a semicolon `;`—it tells the database engine the command is complete!"] }
        ],
        instructions: "Let's inspect Ken the Ninja's complete spending records. Write a query to fetch all columns and rows from the `purchases` table.",
        goals: ["Select all columns using *.", "Query from the purchases table."],
        hints: "Execute: `SELECT * FROM purchases;`", expectedQuery: "SELECT * FROM purchases;", keywords: ["select", "purchases"], editorDefault: "-- Get all records from purchases\n"
    },
    {
        id: 2, course: "SQL_I", chapter: "1. Getting Data", title: "What is a Query?", level: "L1: Getting Data", category: "SQL I",
        slides: [
            { title: "Getting Particular Columns", description: "What if you don't need all the vertical columns? Point your <strong>flashlight</strong> only at the specific column you want by putting its exact name right after `SELECT`!", code: `<span class="keyword">SELECT</span> <span class="column">column_name</span> <span class="keyword">FROM</span> <span class="table">table_name</span>;`, bullets: ["Specify the single column name to avoid pulling extra details.", "💡 <strong>Interview Edge</strong>: Pulling only the columns you actually need (instead of `*`) is a core performance practice. It drastically reduces the memory and network load of database systems!"] }
        ],
        instructions: "We need a clean list of item names purchased. Query only the `name` column for all records from the `purchases` table.",
        goals: ["Select only the name column.", "Query from the purchases table."],
        hints: "Write: `SELECT name FROM purchases;`", expectedQuery: "SELECT name FROM purchases;", keywords: ["select", "name", "purchases"], editorDefault: "-- Select only the name column\n"
    },
    {
        id: 3, course: "SQL_I", chapter: "1. Getting Data", title: "Selecting Multiple Columns", level: "L1: Getting Data", category: "SQL I",
        slides: [
            { title: "Selecting Multiple Columns", description: "You can retrieve multiple specific columns in a single query by separating their names with a comma! The columns will display in the exact order you list them.", code: `<span class="keyword">SELECT</span> <span class="column">column_1</span>, <span class="column">column_2</span> <span class="keyword">FROM</span> <span class="table">table_name</span>;`, bullets: ["Separate column headers using a comma `,`.", "⚠️ <strong>Interview Gotcha</strong>: Do NOT place a comma after the final column name right before `FROM`—that's a syntax error that will crash your query!"] }
        ],
        instructions: "Fetch a list of what items were bought and how much they cost. Retrieve the `name` and the `price` columns for all records in the `purchases` table.",
        goals: ["Select name and price columns separated by a comma.", "Query from the purchases table."],
        hints: "Write: `SELECT name, price FROM purchases;`", expectedQuery: "SELECT name, price FROM purchases;", keywords: ["select", "name", "price", "purchases"], editorDefault: "-- Retrieve name and price columns\n"
    },
    {
        id: 4, course: "SQL_I", chapter: "2. Getting Specific Rows", title: "WHERE", level: "L2: Getting Specific Rows", category: "SQL I",
        slides: [
            { title: "Filtering with WHERE", description: "To retrieve only the horizontal rows that match a specific condition, we append a `WHERE` clause after `FROM`. Think of `WHERE` like a physical <strong>filter sieve</strong>—it drops rows that do not match your criteria, and only lets matching ones pass through!", code: `<span class="keyword">SELECT</span> * <span class="keyword">FROM</span> <span class="table">purchases</span>\n<span class="keyword">WHERE</span> <span class="column">character_name</span> = <span class="string">'Ken the Ninja'</span>;`, bullets: ["The `WHERE` clause filters horizontal rows.", "For text values, wrap the text in single quotes `' '`.", "💡 <strong>Interview Edge</strong>: Text filters are completely case-sensitive in standard databases. Searching for `'ken'` won't find `'Ken'`! Always verify capitalization in technical interviews."] }
        ],
        instructions: "Let's filter our purchases to show only items bought by Ken. Retrieve all columns from the `purchases` table where the `character_name` is exactly `'Ken the Ninja'`.",
        goals: ["Use the WHERE clause.", "Filter where character_name equals 'Ken the Ninja'."],
        hints: "Write: `SELECT * FROM purchases WHERE character_name = 'Ken the Ninja';`", expectedQuery: "SELECT * FROM purchases WHERE character_name = 'Ken the Ninja';", keywords: ["where", "character_name", "purchases"], editorDefault: "-- Filter by character name\n"
    },
    {
        id: 5, course: "SQL_I", chapter: "2. Getting Specific Rows", title: "WHERE (2)", level: "L2: Getting Specific Rows", category: "SQL I",
        slides: [
            { title: "Filtering by Text", description: "To filter by a text column, use the equality operator `=` and single quotes around your text target.", code: `<span class="keyword">SELECT</span> * <span class="keyword">FROM</span> <span class="table">purchases</span>\n<span class="keyword">WHERE</span> <span class="column">category</span> = <span class="string">'Food'</span>;`, bullets: ["Pulls all rows matching the exact string name.", "⚠️ <strong>Interview Gotcha</strong>: In SQL, single quotes `' '` are for text strings. Double quotes `\" \"` are reserved for column or table names in many SQL dialects. Stick to single quotes for values!"] }
        ],
        instructions: "Find all food expenses. Query all columns from the `purchases` table where the `category` is exactly `'Food'`.",
        goals: ["Use the WHERE clause to filter category.", "Filter where category equals 'Food'."],
        hints: "Write: `SELECT * FROM purchases WHERE category = 'Food';`", expectedQuery: "SELECT * FROM purchases WHERE category = 'Food';", keywords: ["where", "category", "purchases"], editorDefault: "-- Filter category by 'Food'\n"
    },
    {
        id: 6, course: "SQL_I", chapter: "2. Getting Specific Rows", title: "Comparison Operators", level: "L2: Getting Specific Rows", category: "SQL I",
        slides: [
            { title: "Comparing Numbers", description: "For numerical columns, use standard mathematical comparison symbols to filter records. You can find numbers that are equal, unequal, greater, or smaller!", code: `<span class="keyword">WHERE</span> <span class="column">price</span> >= 1000;\n<span class="keyword">WHERE</span> <span class="column">price</span> &lt; 500;`, bullets: ["`=`: Equal, `!=` or `&lt;>`: Not Equal.", "`>`: Greater than, `&lt;`: Less than.", "`>=`: Greater than or equal, `&lt;=`: Less than or equal.", "⚠️ <strong>Interview Gotcha</strong>: Do NOT wrap numbers in quotes! Wrapping a number in quotes (e.g. `'1000'`) forces the database to convert data types, which can slow down query performance."] }
        ],
        instructions: "Find all major purchases. Query all columns from the `purchases` table where the item's `price` is greater than or equal to `1000`.",
        goals: ["Use the >= operator in the WHERE clause.", "Filter price greater than or equal to 1000."],
        hints: "Write: `SELECT * FROM purchases WHERE price >= 1000;`", expectedQuery: "SELECT * FROM purchases WHERE price >= 1000;", keywords: ["where", "price", "purchases"], editorDefault: "-- Find price >= 1000\n"
    },
    {
        id: 7, course: "SQL_I", chapter: "2. Getting Specific Rows", title: "LIKE", level: "L2: Getting Specific Rows", category: "SQL I",
        slides: [
            { title: "Text Search with LIKE", description: "What if you don't know the exact spelling, or want to search for a partial match? Use the `LIKE` operator with the `%` wildcard! Think of `%` like a <strong>blank card</strong> that can represent any letters.", code: `<span class="keyword">SELECT</span> * <span class="keyword">FROM</span> <span class="table">purchases</span>\n<span class="keyword">WHERE</span> <span class="column">name</span> <span class="keyword">LIKE</span> <span class="string">'%shirt%'</span>;`, bullets: ["`%` matches zero or more characters.", "`'%shirt%'` searches for the word 'shirt' anywhere inside the text.", "💡 <strong>Interview Edge</strong>: Standard `LIKE` is case-sensitive. If an interviewer asks you to do a case-insensitive search in PostgreSQL, mention `ILIKE`! It works exactly like `LIKE` but ignores capitalization."] }
        ],
        instructions: "Find all items in our logs that represent shirts. Query all columns from the `purchases` table where the `name` contains the word `'shirt'`.",
        goals: ["Use the LIKE operator.", "Place the % wildcard on BOTH sides: '%shirt%'."],
        hints: "Write: `SELECT * FROM purchases WHERE name LIKE '%shirt%';`", expectedQuery: "SELECT * FROM purchases WHERE name LIKE '%shirt%';", keywords: ["like", "name", "purchases"], editorDefault: "-- Search name containing 'shirt'\n"
    },
    {
        id: 8, course: "SQL_I", chapter: "2. Getting Specific Rows", title: "LIKE (2)", level: "L2: Getting Specific Rows", category: "SQL I",
        slides: [
            { title: "Starts / Ends wildcards", description: "By placing the wildcard `%` on only one side of the text, you can find words that start with or end with a specific letter!", code: `<span class="keyword">WHERE</span> category <span class="keyword">LIKE</span> <span class="string">'C%'</span>; -- Starts with C\n<span class="keyword">WHERE</span> category <span class="keyword">LIKE</span> <span class="string">'%g'</span>; -- Ends with g`, bullets: ["`'C%'` matches 'Clothing', 'Car', etc.", "`'%g'` matches 'Clothing', 'Bag', etc."] }
        ],
        instructions: "Filter categorizations starting with 'C'. Query all columns from the `purchases` table where the `category` starts with `'C'`.",
        goals: ["Use LIKE with prefix wildcard.", "Filter where category starts with C ('C%')."],
        hints: "Write: `SELECT * FROM purchases WHERE category LIKE 'C%';`", expectedQuery: "SELECT * FROM purchases WHERE category LIKE 'C%';", keywords: ["like", "category", "purchases"], editorDefault: "-- Category starts with C\n"
    },
    {
        id: 9, course: "SQL_I", chapter: "2. Getting Specific Rows", title: "NOT", level: "L2: Getting Specific Rows", category: "SQL I",
        slides: [
            { title: "Negating Filters with NOT", description: "To select records that do NOT match a condition, place the `NOT` keyword immediately before the column condition.", code: `<span class="keyword">SELECT</span> * <span class="keyword">FROM</span> <span class="table">purchases</span>\n<span class="keyword">WHERE</span> <span class="keyword">NOT</span> <span class="column">category</span> = <span class="string">'Food'</span>;`, bullets: ["Reverses the truth value of any condition.", "💡 <strong>Interview Edge</strong>: While `NOT column = 'Value'` works, you can also write `column != 'Value'` or `column &lt;> 'Value'`. `&lt;>` is the official, ISO-standard SQL operator for 'not equal'."] }
        ],
        instructions: "Get all non-food transactions. Query all columns from the `purchases` table where the `category` is NOT `'Food'`.",
        goals: ["Use the NOT operator in your filter.", "Filter where category is NOT 'Food'."],
        hints: "Write: `SELECT * FROM purchases WHERE NOT category = 'Food';`", expectedQuery: "SELECT * FROM purchases WHERE NOT category = 'Food';", keywords: ["not", "category", "purchases"], editorDefault: "-- Exclude food category\n"
    },
    {
        id: 10, course: "SQL_I", chapter: "2. Getting Specific Rows", title: "IS NULL ・ IS NOT NULL", level: "L2: Getting Specific Rows", category: "SQL I",
        slides: [
            { title: "Filtering NULL values", description: "Empty values in databases are represented in SQL as `NULL` (no data recorded). Comparing NULLs is a classic interview trap!", code: `<span class="keyword">WHERE</span> price <span class="keyword">IS NULL</span>; -- Finds empty prices\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>; -- Finds filled prices`, bullets: ["⚠️ <strong>Interview Gotcha</strong>: You <strong>CANNOT</strong> use `= NULL` or `!= NULL`! In SQL, comparing anything to `NULL` using `=` results in `UNKNOWN`. Always use the `IS NULL` or `IS NOT NULL` operators!"] }
        ],
        instructions: "Identify purchases that have no recorded price (free items). Query all columns from the `purchases` table where the `price` column is `NULL`.",
        goals: ["Use the IS NULL operator.", "Filter price is empty."],
        hints: "Write: `SELECT * FROM purchases WHERE price IS NULL;`", expectedQuery: "SELECT * FROM purchases WHERE price IS NULL;", keywords: ["is", "null", "purchases"], editorDefault: "-- Find empty price records\n"
    },
    {
        id: 11, course: "SQL_I", chapter: "2. Getting Specific Rows", title: "AND ・ OR", level: "L2: Getting Specific Rows", category: "SQL I",
        slides: [
            { title: "Logical AND/OR", description: "Chain multiple expressions in your `WHERE` sieve filter using logical `AND` (both conditions must be true) and `OR` (at least one condition must be true).", code: `<span class="keyword">WHERE</span> cond1 <span class="keyword">AND</span> cond2; -- Both must be true\n<span class="keyword">WHERE</span> cond3 <span class="keyword">OR</span> cond4; -- At least one must be true`, bullets: ["💡 <strong>Interview Edge</strong>: Databases evaluate `AND` <strong>before</strong> `OR`. When combining them, always use parentheses `( )` to explicitly define your calculation order and avoid logical bugs!"] }
        ],
        instructions: "Find all of Ken the Ninja's food purchases. Select all columns from the `purchases` table where `character_name` is exactly `'Ken the Ninja'` AND the `category` is exactly `'Food'`.",
        goals: ["Use the AND operator.", "Filter where character_name = 'Ken the Ninja' AND category = 'Food'."],
        hints: "Write: `SELECT * FROM purchases WHERE character_name = 'Ken the Ninja' AND category = 'Food';`", expectedQuery: "SELECT * FROM purchases WHERE character_name = 'Ken the Ninja' AND category = 'Food';", keywords: ["and", "character_name", "category", "purchases"], editorDefault: "-- Ken's food purchases\n"
    },
    {
        id: 12, course: "SQL_I", chapter: "3. Processing the Results", title: "ORDER BY", level: "L3: Processing Results", category: "SQL I",
        slides: [
            { title: "Sorting with ORDER BY", description: "To sort output records in specific sequences, we append the `ORDER BY` clause. Think of `ORDER BY` like lining up folders or items in a row by their <strong>height</strong>, <strong>age</strong>, or <strong>price</strong>!", code: `<span class="keyword">SELECT</span> * <span class="keyword">FROM</span> <span class="table">purchases</span>\n<span class="keyword">ORDER BY</span> <span class="column">price</span> <span class="keyword">DESC</span>;`, bullets: ["`ASC` sorts in ascending order (small to large).", "`DESC` sorts in descending order (large to small).", "⚠️ <strong>Interview Gotcha</strong>: By default, SQL sorts in ascending (`ASC`) order. You do NOT need to write `ASC` explicitly! Omitting `ASC` shows senior engineers you understand SQL defaults."] }
        ],
        instructions: "Sort all our purchases from most expensive to cheapest. Select all columns from the `purchases` table and sort them by `price` in descending order (`DESC`).",
        goals: ["Use the ORDER BY clause.", "Specify DESC to sort price in descending order."],
        hints: "Write: `SELECT * FROM purchases ORDER BY price DESC;`", expectedQuery: "SELECT * FROM purchases ORDER BY price DESC;", keywords: ["order", "by", "desc", "purchases"], editorDefault: "-- Sort by price descending\n"
    },
    {
        id: 13, course: "SQL_I", chapter: "3. Processing the Results", title: "LIMIT", level: "L3: Processing Results", category: "SQL I",
        slides: [
            { title: "Limiting Output Row Counts", description: "To restrict the number of rows returned, use the `LIMIT` clause at the very end of your query. Think of `LIMIT` like a <strong>cutoff line</strong> that stops the database engine from returning any rows past your specified count!", code: `<span class="keyword">SELECT</span> * <span class="keyword">FROM</span> <span class="table">purchases</span>\n<span class="keyword">LIMIT</span> 5;`, bullets: ["`LIMIT` is always the final clause executed.", "💡 <strong>Interview Edge</strong>: In production databases with billions of rows, running a raw `SELECT` query without `LIMIT` can hang the server or cost thousands of dollars in cloud computing! Always use `LIMIT` to explore data safely."] }
        ],
        instructions: "Find the 5 cheapest purchases. Select all columns from the `purchases` table, sort them by `price` in ascending order, and limit the output to exactly `5` records.",
        goals: ["Use ORDER BY price to sort ascending.", "Apply LIMIT 5 at the end."],
        hints: "Write: `SELECT * FROM purchases ORDER BY price ASC LIMIT 5;`", expectedQuery: "SELECT * FROM purchases ORDER BY price ASC LIMIT 5;", keywords: ["order", "by", "limit", "purchases"], editorDefault: "-- Top 5 cheapest records\n"
    },
    {
        id: 14, course: "SQL_I", chapter: "4. Final Project", title: "Applying What You've Learned", level: "L3: Processing Results", category: "SQL I",
        slides: [
            { title: "Assembling a Complete Query", description: "Let's put everything you learned in SQL I together into a single master analysis query! Let's review the syntax structure.", bullets: ["Standard written order: `SELECT` -> `FROM` -> `WHERE` -> `ORDER BY` -> `LIMIT`.", "💡 <strong>Interview Edge</strong>: The computer actually runs your clauses in a completely different physical order: `FROM` (opens cabinet) -> `WHERE` (sieve filters) -> `SELECT` (flashlight points to columns) -> `ORDER BY` (sorts rows) -> `LIMIT` (cuts off output). Understanding this physical execution order is a very common junior/mid-level test!"] }
        ],
        instructions: "Find the 3 most expensive purchases made by Ken the Ninja that cost $1,000 or more. Select the `name` and `price` columns from the `purchases` table. Filter where `character_name` is `'Ken the Ninja'` AND the `price` is greater than or equal to `1000`. Sort the results by `price` in descending order and limit to exactly `3` rows.",
        goals: ["Select only name and price.", "Filter where character_name = 'Ken the Ninja' AND price >= 1000.", "Sort price descending, and limit output to 3 rows."],
        hints: "Combine: `SELECT name, price FROM purchases WHERE character_name = 'Ken the Ninja' AND price >= 1000 ORDER BY price DESC LIMIT 3;`", expectedQuery: "SELECT name, price FROM purchases WHERE character_name = 'Ken the Ninja' AND price >= 1000 ORDER BY price DESC LIMIT 3;", keywords: ["select", "where", "and", "order", "by", "desc", "limit", "purchases"], editorDefault: "-- Complete SQL I graduation query!\n"
    },

    // ==========================================
    // ============ SQL II COURSE =============
    // ==========================================
    {
        id: 15, course: "SQL_II", chapter: "1. Process Search Results", title: "DISTINCT", level: "L1: Process Results", category: "SQL II",
        slides: [
            { title: "Removing Duplicates with DISTINCT", description: "To retrieve only unique values from a column, bypassing duplicate entries, prepend `DISTINCT` to the column name. Think of `DISTINCT` like a <strong>de-duplicating filter</strong> that scans a list and merges duplicates so you only see unique values!", code: `<span class="keyword">SELECT DISTINCT</span>(<span class="column">category</span>) <span class="keyword">FROM</span> <span class="table">purchases</span>;`, bullets: ["Merges repeating row values into single entries.", "💡 <strong>Interview Edge</strong>: Under the hood, `DISTINCT` requires the database to sort or hash all rows to find duplicates, which can be high-cost! On large-scale production tables, avoid using `DISTINCT` if the table design already guarantees unique rows."] }
        ],
        instructions: "Get a list of all distinct category names recorded in Ken's transactions. Select the distinct `category` column values from the `purchases` table.",
        goals: ["Use the DISTINCT function.", "Select from purchases."],
        hints: "Write: `SELECT DISTINCT(category) FROM purchases;`", expectedQuery: "SELECT DISTINCT(category) FROM purchases;", keywords: ["distinct", "purchases"], editorDefault: "-- Get unique categories\n"
    },
    {
        id: 16, course: "SQL_II", chapter: "1. Process Search Results", title: "Arithmetic Operators", level: "L1: Process Results", category: "SQL II",
        slides: [
            { title: "Calculated Fields", description: "You can perform mathematical operations (`+`, `-`, `*`, `/`) directly inside your query calculations to transform column values as they are fetched.", code: `<span class="keyword">SELECT</span> price * 1.10 <span class="keyword">AS</span> price_with_tax <span class="keyword">FROM</span> purchases;`, bullets: ["Transforms numeric values cell-by-cell on the fly.", "💡 <strong>Interview Edge</strong>: Always alias calculated fields with a clear name using `AS`. This makes the output columns readable and clean for backend developers consuming your data!"] }
        ],
        instructions: "Calculate a 10% tax for each purchase. Select the `name` column and the calculated field `price * 1.10` (aliased as `price_with_tax`) from the `purchases` table.",
        goals: ["Select name and the calculated field price * 1.10.", "Alias the calculation as price_with_tax."],
        hints: "Write: `SELECT name, price * 1.10 AS price_with_tax FROM purchases;`", expectedQuery: "SELECT name, price * 1.10 AS price_with_tax FROM purchases;", keywords: ["price", "as", "purchases"], editorDefault: "-- Select with arithmetic calculated tax\n"
    },
    {
        id: 17, course: "SQL_II", chapter: "2. Using Aggregate Functions", title: "SUM", level: "L2: Aggregates", category: "SQL II",
        slides: [
            { title: "SUM Function", description: "Aggregate functions perform math on a whole vertical column rather than individual cell values. To calculate the grand total sum of a column, use `SUM`.", code: `<span class="keyword">SELECT</span> <span class="keyword">SUM</span>(price) <span class="keyword">FROM</span> <span class="table">purchases</span>;`, bullets: ["Sums all values in the column into a single output cell.", "⚠️ <strong>Interview Gotcha</strong>: What happens if your column contains empty `NULL` values? `SUM` completely ignores them in its total calculation, rather than causing a calculation crash!"] }
        ],
        instructions: "Calculate the sum total of all prices spent across all purchases.",
        goals: ["Use SUM(price) function."],
        hints: "Write: `SELECT SUM(price) FROM purchases;`", expectedQuery: "SELECT SUM(price) FROM purchases;", keywords: ["sum", "purchases"], editorDefault: "-- Sum total of prices\n"
    },
    {
        id: 18, course: "SQL_II", chapter: "2. Using Aggregate Functions", title: "AVG", level: "L2: Aggregates", category: "SQL II",
        slides: [
            { title: "AVG Function", description: "To calculate the mathematical average (mean) of all values inside a column, use `AVG`.", code: `<span class="keyword">SELECT</span> <span class="keyword">AVG</span>(price) <span class="keyword">FROM</span> <span class="table">purchases</span>;`, bullets: ["Computes total sum divided by the number of entries.", "⚠️ <strong>Interview Gotcha</strong>: The `AVG` function ignores `NULL` values! For example, if you have prices `100`, `200`, and `NULL`, `AVG` returns `150` (sum divided by 2), NOT `100` (sum divided by 3). Be ready to explain this calculation bias to interviewers!"] }
        ],
        instructions: "Calculate the average transaction price made by Ken the Ninja.",
        goals: ["Use AVG(price) function.", "Filter character_name = 'Ken the Ninja'."],
        hints: "Write: `SELECT AVG(price) FROM purchases WHERE character_name = 'Ken the Ninja';`", expectedQuery: "SELECT AVG(price) FROM purchases WHERE character_name = 'Ken the Ninja';", keywords: ["avg", "purchases"], editorDefault: "-- Ken's average price\n"
    },
    {
        id: 19, course: "SQL_II", chapter: "2. Using Aggregate Functions", title: "COUNT", level: "L2: Aggregates", category: "SQL II",
        slides: [
            { title: "COUNT Function", description: "To count how many records exist or match a specific filter, we use `COUNT`.", code: `<span class="keyword">SELECT</span> <span class="keyword">COUNT</span>(*) <span class="keyword">FROM</span> <span class="table">purchases</span>;\n<span class="keyword">SELECT</span> <span class="keyword">COUNT</span>(price) <span class="keyword">FROM</span> <span class="table">purchases</span>;`, bullets: ["`COUNT(*)` counts every row, including rows that contain empty NULL values.", "`COUNT(column_name)` counts ONLY rows where that specific column is NOT NULL.", "💡 <strong>Interview Edge</strong>: Interviewers LOVE testing the difference between `COUNT(*)` and `COUNT(column)`. Make sure to state that `COUNT(*)` counts physical records, whereas `COUNT(column)` ignores `NULL` cells!"] }
        ],
        instructions: "Query the total number of transactions recorded in the purchases logs.",
        goals: ["Use COUNT(*) function."],
        hints: "Write: `SELECT COUNT(*) FROM purchases;`", expectedQuery: "SELECT COUNT(*) FROM purchases;", keywords: ["count", "purchases"], editorDefault: "-- Count all records\n"
    },
    {
        id: 20, course: "SQL_II", chapter: "2. Using Aggregate Functions", title: "MAX・MIN", level: "L2: Aggregates", category: "SQL II",
        slides: [
            { title: "MAX & MIN Functions", description: "To find the highest or lowest numeric value inside a column, we use `MAX` and `MIN` respectively.", code: `<span class="keyword">SELECT</span> <span class="keyword">MAX</span>(price), <span class="keyword">MIN</span>(price) <span class="keyword">FROM</span> <span class="table">purchases</span>;`, bullets: ["`MAX` finds the highest value; `MIN` finds the lowest value.", "💡 <strong>Interview Edge</strong>: `MAX` and `MIN` are highly efficient because databases can pull them instantly if the column is indexed. These functions also work on alphabetical columns, where `MIN` finds `'A'` and `MAX` finds `'Z'`!"] }
        ],
        instructions: "Get the highest price and lowest price inside our purchases logs.",
        goals: ["Use MAX(price) and MIN(price)."],
        hints: "Write: `SELECT MAX(price), MIN(price) FROM purchases;`", expectedQuery: "SELECT MAX(price), MIN(price) FROM purchases;", keywords: ["max", "min", "purchases"], editorDefault: "-- Find max/min prices\n"
    },
    {
        id: 21, course: "SQL_II", chapter: "3. Grouping Data", title: "GROUP BY", level: "L3: Grouping Data", category: "SQL II",
        slides: [
            { title: "Grouping with GROUP BY", description: "What if you want to calculate totals or averages for different categories separately? We use the `GROUP BY` clause. Think of `GROUP BY` like sorting a massive pile of laundry into <strong>separate color baskets</strong> (e.g. food items in one basket, clothing in another) before calculating summaries for each!", code: `<span class="keyword">SELECT</span> category, <span class="keyword">SUM</span>(price) <span class="keyword">FROM</span> <span class="table">purchases</span>\n<span class="keyword">GROUP BY</span> category;`, bullets: ["Groups rows sharing values so you can run aggregates on each basket.", "⚠️ <strong>Interview Gotcha</strong>: Any column you put in the `SELECT` list that is NOT inside an aggregate function (like `SUM` or `AVG`) <strong>MUST</strong> be included in the `GROUP BY` clause, otherwise SQL will throw a syntax crash!"] }
        ],
        instructions: "Calculate the total expenditure for each product category. Select the `category` and the sum of `price` from the `purchases` table, grouped by `category`.",
        goals: ["Select category and SUM(price).", "Group by category."],
        hints: "Write: `SELECT category, SUM(price) FROM purchases GROUP BY category;`", expectedQuery: "SELECT category, SUM(price) FROM purchases GROUP BY category;", keywords: ["group", "by", "sum", "purchases"], editorDefault: "-- Group by category\n"
    },
    {
        id: 22, course: "SQL_II", chapter: "3. Grouping Data", title: "GROUP BY (WHERE)", level: "L3: Grouping Data", category: "SQL II",
        slides: [
            { title: "Filtering Before Grouping", description: "You can combine standard `WHERE` filters and `GROUP BY` clauses. Remember our physical execution order: the database opens the cabinet (`FROM`), filters raw rows using our sieve filter (`WHERE`), and only then sorts the remaining rows into color baskets (`GROUP BY`)!", code: `<span class="keyword">SELECT</span> category, <span class="keyword">SUM</span>(price) <span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price > 500\n<span class="keyword">GROUP BY</span> category;`, bullets: ["`WHERE` filters the individual rows BEFORE any grouping occurs.", "💡 <strong>Interview Edge</strong>: Filtering out noisy or irrelevant rows in `WHERE` before grouping reduces the workload, making your aggregation query run substantially faster!"] }
        ],
        instructions: "Find how much each character spent on clothing items. Select `character_name` and the sum of `price` from `purchases`, filter where `category = 'Clothing'`, and group by `character_name`.",
        goals: ["Select character_name and SUM(price).", "Filter category = 'Clothing' inside WHERE.", "Group by character_name."],
        hints: "Write: `SELECT character_name, SUM(price) FROM purchases WHERE category = 'Clothing' GROUP BY character_name;`", expectedQuery: "SELECT character_name, SUM(price) FROM purchases WHERE category = 'Clothing' GROUP BY character_name;", keywords: ["group", "by", "sum", "where", "purchases"], editorDefault: "-- Group character spending on clothing\n"
    },
    {
        id: 23, course: "SQL_II", chapter: "3. Grouping Data", title: "HAVING", level: "L3: Grouping Data", category: "SQL II",
        slides: [
            { title: "Filter Groups with HAVING", description: "What if we want to filter the grouped baskets themselves based on their calculated summaries? We append the `HAVING` clause. Think of `HAVING` like <strong>weighing the laundry baskets</strong> and throwing away any basket that weighs less than a certain limit!", code: `<span class="keyword">SELECT</span> category, <span class="keyword">SUM</span>(price)\n<span class="keyword">FROM</span> purchases\n<span class="keyword">GROUP BY</span> category\n<span class="keyword">HAVING</span> <span class="keyword">SUM</span>(price) > 5000;`, bullets: ["`HAVING` filters aggregates after rows are grouped.", "💡 <strong>Interview Edge (The #1 SQL Question!)</strong>: `WHERE` filters rows <strong>before</strong> grouping, whereas `HAVING` filters groups <strong>after</strong> grouping. ⚠️ <strong>Gotcha</strong>: You can NEVER put aggregate functions like `SUM(price) > 5000` inside `WHERE` because grouping has not occurred yet!"] }
        ],
        instructions: "Identify categories where our sum of prices spent exceeds or equals $5,000. Group by `category` and filter groups using `HAVING`.",
        goals: ["Group by category.", "Use HAVING SUM(price) >= 5000."],
        hints: "Write: `SELECT category, SUM(price) FROM purchases GROUP BY category HAVING SUM(price) >= 5000;`", expectedQuery: "SELECT category, SUM(price) FROM purchases GROUP BY category HAVING SUM(price) >= 5000;", keywords: ["group", "by", "having", "sum", "purchases"], editorDefault: "-- Filter groups on expenditure\n"
    },
    {
        id: 24, course: "SQL_II", chapter: "4. Final Project", title: "Applying What You've Learned", level: "L3: Grouping Data", category: "SQL II",
        slides: [
            { title: "Mastering Aggregations", description: "Let's put everything you learned in SQL II together to audit expenditure groups. Think about the full physical execution order!", bullets: ["Syntax Order: `SELECT` -> `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `ORDER BY` -> `LIMIT`.", "💡 <strong>Interview Edge</strong>: The computer physical execution order is: `FROM` (opens cabinet) -> `WHERE` (filters rows) -> `GROUP BY` (groups rows into baskets) -> `HAVING` (filters baskets) -> `SELECT` (flashlight points to columns) -> `DISTINCT` -> `ORDER BY` -> `LIMIT`. Because `HAVING` executes BEFORE `SELECT`, you cannot use column aliases created in `SELECT` inside your `HAVING` filters in standard SQL dialects!"] }
        ],
        instructions: "Find all characters whose total expenditure exceeds $5,000. Select the `character_name` and the sum of `price` from the `purchases` table. Group by `character_name` and filter the groups where the sum of price is greater than `5000`.",
        goals: ["Select character_name and SUM(price).", "Group by character_name.", "Filter sum of price > 5000 using HAVING."],
        hints: "Write: `SELECT character_name, SUM(price) FROM purchases GROUP BY character_name HAVING SUM(price) > 5000;`", expectedQuery: "SELECT character_name, SUM(price) FROM purchases GROUP BY character_name HAVING SUM(price) > 5000;", keywords: ["group", "by", "having", "sum", "purchases"], editorDefault: "-- Final SQL II Project\n"
    },

    // ==========================================
    // ============ SQL III COURSE ============
    // ==========================================
    {
        id: 25, course: "SQL_III", chapter: "1. Using Subqueries", title: "The players Table", level: "L1: Subqueries", category: "SQL III",
        slides: [{ title: "Sports Database Context", description: "Welcome to SQL III! We will explore a sports league database containing columns inside the `players` table: `id` (primary key), `name`, `height`, `weight`, `country_id`, and `team_id` (foreign keys). Let's start by doing a basic review!", bullets: ["Primary Key `id` is a unique index tag for each player.", "Foreign keys connect records to other tables in our database cabinet."] }],
        instructions: "Retrieve all columns and rows from the sports `players` table to inspect the logs.",
        goals: ["Query all columns from the players table."],
        hints: "Write: `SELECT * FROM players;`", expectedQuery: "SELECT * FROM players;", keywords: ["select", "players"], editorDefault: "-- Fetch sports players\n"
    },
    {
        id: 26, course: "SQL_III", chapter: "1. Using Subqueries", title: "Subqueries", level: "L1: Subqueries", category: "SQL III",
        slides: [
            { title: "Subqueries", description: "What if you want to find records matching a condition that requires calculation first (like finding players taller than average)? Use a nested query in parentheses! Think of subqueries like <strong>nested brackets in math</strong>: the computer evaluates the inner query first, and then plugs the result into the outer filter!", code: `<span class="keyword">SELECT</span> * <span class="keyword">FROM</span> players\n<span class="keyword">WHERE</span> height > (\n  <span class="keyword">SELECT</span> <span class="keyword">AVG</span>(height) <span class="keyword">FROM</span> players\n);`, bullets: ["The inside subquery must be wrapped in parentheses `( )`.", "💡 <strong>Interview Edge</strong>: You can nest subqueries inside `WHERE`, `FROM`, or `SELECT` clauses. While powerful, nested queries can be slow! Always mention that in high-volume production databases, senior engineers often rewrite subqueries as `JOIN`s to allow the optimizer to run them faster."] }
        ],
        instructions: "Find players taller than the overall average player height. Select `name` and `height` from `players` where height is greater than the average height calculated in a subquery.",
        goals: ["Select name and height.", "Use subquery for average height.", "Filter heights strictly greater than average."],
        hints: "Write: `SELECT name, height FROM players WHERE height > (SELECT AVG(height) FROM players);`", expectedQuery: "SELECT name, height FROM players WHERE height > (SELECT AVG(height) FROM players);", keywords: ["select", "where", "avg", "players"], editorDefault: "-- Compare height with subquery\n"
    },
    {
        id: 27, course: "SQL_III", chapter: "1. Using Subqueries", title: "AS", level: "L1: Subqueries", category: "SQL III",
        slides: [
            { title: "Aliasing", description: "Use the `AS` keyword to rename output column headers. This gives your results clear, friendly labels.", code: `<span class="keyword">SELECT</span> name <span class="keyword">AS</span> athlete_name <span class="keyword">FROM</span> players;`, bullets: ["Temp renames for headers in the returned grid view.", "💡 <strong>Interview Edge</strong>: Column aliases can make report outputs beautiful, but remember: standard SQL dialects do NOT allow using aliases in `WHERE` or `HAVING` clauses because they execute before the `SELECT` list assigns the alias name!"] }
        ],
        instructions: "Query player roster. Select `name` (aliased as `player_name`) and `height` (aliased as `player_height`) from `players` table.",
        goals: ["Use the AS keyword twice.", "Alias name as player_name.", "Alias height as player_height."],
        hints: "Write: `SELECT name AS player_name, height AS player_height FROM players;`", expectedQuery: "SELECT name AS player_name, height AS player_height FROM players;", keywords: ["as", "player_name", "player_height", "players"], editorDefault: "-- Select with custom AS aliases\n"
    },
    {
        id: 28, course: "SQL_III", chapter: "2. Multiple Tables", title: "The countries Table", level: "L2: Joining Tables", category: "SQL III",
        slides: [{ title: "Country Lookup Keys", description: "Let's inspect the reference lookup table named `countries` which coordinates standard string names to country IDs.", bullets: ["Contains lookup records matching `players.country_id` to country details."] }],
        instructions: "Select all columns and rows from the `countries` table.",
        goals: ["Query all columns from the countries table."],
        hints: "Write: `SELECT * FROM countries;`", expectedQuery: "SELECT * FROM countries;", keywords: ["select", "countries"], editorDefault: "-- Get lookup countries\n"
    },
    {
        id: 29, course: "SQL_III", chapter: "2. Multiple Tables", title: "Combining Tables", level: "L2: Joining Tables", category: "SQL III",
        slides: [
            { title: "The INNER JOIN", description: "To combine columns from two different tables, we use the `JOIN` command. Think of `INNER JOIN` like matching <strong>Lego bricks</strong> that have matching connecting knobs! We pair records from both tables wherever keys match, discarding rows with no match.", code: `<span class="keyword">SELECT</span> * <span class="keyword">FROM</span> players\n<span class="keyword">JOIN</span> countries\n<span class="keyword">ON</span> players.country_id = countries.id;`, bullets: ["`JOIN table_name` defines the right table to attach.", "`ON left_table.key = right_table.key` sets the Lego knob matching rule.", "💡 <strong>Interview Edge</strong>: Writing `JOIN` defaults to an `INNER JOIN` in all standard databases. Omitting `INNER` is completely standard in technical interviews."] }
        ],
        instructions: "Join the `players` table to the `countries` table where `players.country_id` matches `countries.id`.",
        goals: ["Use the JOIN keyword.", "Join where country_id equals countries.id."],
        hints: "Write: `SELECT * FROM players JOIN countries ON players.country_id = countries.id;`", expectedQuery: "SELECT * FROM players JOIN countries ON players.country_id = countries.id;", keywords: ["join", "on", "players", "countries"], editorDefault: "-- Inner join players and countries\n"
    },
    {
        id: 30, course: "SQL_III", chapter: "2. Multiple Tables", title: "JOIN", level: "L2: Joining Tables", category: "SQL III",
        slides: [
            { title: "Specific Columns in JOINs", description: "When combining tables, columns can share identical names (like `name`). Use explicit **dot notation** (`table.column`) to direct your flashlight at the precise column you want!", code: `<span class="keyword">SELECT</span> players.name, countries.name\n<span class="keyword">FROM</span> players\n<span class="keyword">JOIN</span> countries\n<span class="keyword">ON</span> players.country_id = countries.id;`, bullets: ["`players.name` pulls player name; `countries.name` pulls country name.", "⚠️ <strong>Interview Gotcha</strong>: Failing to specify dot notation for columns that exist in both tables causes an 'Ambiguous Column Reference' crash! Interviewers look closely for this error on whiteboards."] }
        ],
        instructions: "Retrieve `players.name` (aliased as `player_name`) and `countries.name` (aliased as `country_name`) by performing a `JOIN` on country IDs.",
        goals: ["Select players.name AS player_name.", "Select countries.name AS country_name.", "Perform key JOIN on country IDs."],
        hints: "Write: `SELECT players.name AS player_name, countries.name AS country_name FROM players JOIN countries ON players.country_id = countries.id;`", expectedQuery: "SELECT players.name AS player_name, countries.name AS country_name FROM players JOIN countries ON players.country_id = countries.id;", keywords: ["players", "countries", "join", "on"], editorDefault: "-- Selected columns from join\n"
    },
    {
        id: 31, course: "SQL_III", chapter: "2. Multiple Tables", title: "LEFT JOIN", level: "L2: Joining Tables", category: "SQL III",
        slides: [
            { title: "Outer LEFT JOIN", description: "What if you want to keep all records from your first (left) table even if they don't find a matching Lego knob in the second (right) table? Use `LEFT JOIN`! Think of it like holding all Lego bricks in your <strong>left hand</strong>: you keep every left row, filling missing right-side values with empty <strong>NULL</strong> tags!", code: `<span class="keyword">SELECT</span> players.name, teams.name\n<span class="keyword">FROM</span> players\n<span class="keyword">LEFT JOIN</span> teams\n<span class="keyword">ON</span> players.team_id = teams.id;`, bullets: ["Keeps every row from the LEFT table, even unmatched ones.", "Pads empty right-hand columns with standard `NULL` fields.", "💡 <strong>Interview Edge (NULL Filtering)</strong>: This is a huge technical favorite! If asked to 'Find all entities with no matches' (e.g., players without teams), perform a `LEFT JOIN` and filter with `WHERE right_table.id IS NULL` to isolate unmatched records!"] }
        ],
        instructions: "Audit players and teams. Select `players.name` and `teams.name` by performing a `LEFT JOIN` from `players` (left table) to `teams` (right table) matching on team ID.",
        goals: ["Use the LEFT JOIN keyword.", "Join ON players.team_id = teams.id.", "Observe NULL values for players without teams (free agents)."],
        hints: "Write: `SELECT players.name, teams.name FROM players LEFT JOIN teams ON players.team_id = teams.id;`", expectedQuery: "SELECT players.name, teams.name FROM players LEFT JOIN teams ON players.team_id = teams.id;", keywords: ["left", "join", "players", "teams"], editorDefault: "-- Left join player teams\n"
    },
    {
        id: 32, course: "SQL_III", chapter: "3. Final Challenges", title: "Applying Your Skills", level: "L3: Final Challenges", category: "SQL III",
        slides: [
            { title: "Grouping Joins", description: "Let's combine joins and grouped partitions into a single robust reporting query! Remember: you can run `SUM` or `AVG` aggregates directly on your merged tables after joins.", bullets: ["Join keys match tables first, then `GROUP BY` splits rows into color baskets.", "Perfect for country-by-country averages or department revenue summaries."] }
        ],
        instructions: "Calculate the average player height for each country. Select the country `name` from the `countries` table (aliased as `country_name`) and the average `height` from the `players` table (aliased as `average_height`). Join the `players` table to the `countries` table matching country IDs, and group by the country `name`.",
        goals: ["Select countries.name AS country_name.", "Select AVG(players.height) AS average_height.", "JOIN countries and players.", "Group by countries.name."],
        hints: "Write: `SELECT countries.name AS country_name, AVG(players.height) AS average_height FROM players JOIN countries ON players.country_id = countries.id GROUP BY countries.name;`", expectedQuery: "SELECT countries.name AS country_name, AVG(players.height) AS average_height FROM players JOIN countries ON players.country_id = countries.id GROUP BY countries.name;", keywords: ["join", "on", "group", "by", "players", "countries"], editorDefault: "-- Final SQL III Project\n"
    },

    // ==========================================
    // =========== DOJO SQL I COURSE ===========
    // ==========================================
    {
        id: 33, course: "Dojo_SQL_I", chapter: "1. Analyzing a Fashion Site Database", title: "Analysis with SQL", level: "L1: Fashion Site Analysis", category: "Dojo SQL I",
        slides: [{ title: "The Fashion Site Database", description: "Welcome to Dojo! We will analyze a commercial apparel store containing lookup tables named: `users` (demographics), `items` (catalog products), and `sales_records` (individual transactions)." }],
        instructions: "Explore the catalog. Select all columns and rows from the `items` table.",
        goals: ["Query all columns from the items table."],
        hints: "Write: `SELECT * FROM items;`", expectedQuery: "SELECT * FROM items;", keywords: ["select", "items"], editorDefault: "-- Explore dojo items catalog\n"
    },
    {
        id: 34, course: "Dojo_SQL_I", chapter: "1. Analyzing a Fashion Site Database", title: "Users", level: "L1: Fashion Site Analysis", category: "Dojo SQL I",
        slides: [{ title: "Fashion Demographics", description: "Inspect demographics like gender and age inside the dojo `users` table." }],
        instructions: "Retrieve a summary list of all our registered users. Select the `name`, `gender`, and `age` columns from the `users` table.",
        goals: ["Select name, gender, and age columns.", "Query from the users table."],
        hints: "Write: `SELECT name, gender, age FROM users;`", expectedQuery: "SELECT name, gender, age FROM users;", keywords: ["select", "users"], editorDefault: "-- Demographics listing\n"
    },
    {
        id: 35, course: "Dojo_SQL_I", chapter: "1. Analyzing a Fashion Site Database", title: "Product Analysis", level: "L1: Fashion Site Analysis", category: "Dojo SQL I",
        slides: [{ title: "Catalog Audits", description: "Audit product names, prices, and targeting." }],
        instructions: "Find all unisex items in stock. Select the `name` and `price` columns from the `items` table where `gender` is exactly `'unisex'`.",
        goals: ["Select only name and price.", "Filter where gender equals 'unisex'."],
        hints: "Write: `SELECT name, price FROM items WHERE gender = 'unisex';`", expectedQuery: "SELECT name, price FROM items WHERE gender = 'unisex';", keywords: ["where", "gender", "items"], editorDefault: "-- Unisex apparel lookup\n"
    },
    {
        id: 36, course: "Dojo_SQL_I", chapter: "1. Analyzing a Fashion Site Database", title: "Products Analysis (2)", level: "L1: Fashion Site Analysis", category: "Dojo SQL I",
        slides: [{ title: "Price limits", description: "Filter catalog price boundaries." }],
        instructions: "Find all products that cost less than or equal to $5,000. Select the `name` and `price` columns from the `items` table where `price` is less than or equal to `5000`.",
        goals: ["Select name and price.", "Filter where price <= 5000."],
        hints: "Write: `SELECT name, price FROM items WHERE price <= 5000;`", expectedQuery: "SELECT name, price FROM items WHERE price <= 5000;", keywords: ["price", "items"], editorDefault: "-- Budget products search\n"
    },
    {
        id: 37, course: "Dojo_SQL_I", chapter: "1. Analyzing a Fashion Site Database", title: "Product Analysis (3)", level: "L1: Fashion Site Analysis", category: "Dojo SQL I",
        slides: [{ title: "Gender specific targeting", description: "Find products targeting specific audiences." }],
        instructions: "Find male items containing 'shirt' or 'pants' in their name. Select all columns from the `items` table where the `gender` is `'male'` AND (`name` contains `'shirt'` OR `name` contains `'pants'`).",
        goals: ["Select all columns.", "Filter where gender = 'male' AND (name LIKE '%shirt%' OR name LIKE '%pants%')."],
        hints: "Use parentheses to prioritize the OR filter: `SELECT * FROM items WHERE gender = 'male' AND (name LIKE '%shirt%' OR name LIKE '%pants%');`", expectedQuery: "SELECT * FROM items WHERE gender = 'male' AND (name LIKE '%shirt%' OR name LIKE '%pants%');", keywords: ["male", "like", "items"], editorDefault: "-- Targeted male products\n"
    },
    {
        id: 38, course: "Dojo_SQL_I", chapter: "1. Analyzing a Fashion Site Database", title: "Sales History", level: "L1: Fashion Site Analysis", category: "Dojo SQL I",
        slides: [{ title: "The Transaction Logs", description: "Explore the `sales_records` database showing item IDs purchased at particular dates." }],
        instructions: "Select all columns and rows from the `sales_records` table.",
        goals: ["Query all columns from sales_records."],
        hints: "Write: `SELECT * FROM sales_records;`", expectedQuery: "SELECT * FROM sales_records;", keywords: ["select", "sales_records"], editorDefault: "-- Fetch sales logs\n"
    },
    {
        id: 39, course: "Dojo_SQL_I", chapter: "1. Analyzing a Fashion Site Database", title: "Sales and Profits", level: "L1: Fashion Site Analysis", category: "Dojo SQL I",
        slides: [{ title: "Revenue Audits", description: "Combine sales logs with product prices to check revenue." }],
        instructions: "Join sales logs and catalog tables. Select `sales_records.id` (as `sale_id`), `items.name`, and `items.price`. Join `sales_records` to the `items` table matching on `item_id`.",
        goals: ["Select sales_records.id AS sale_id, items.name, items.price.", "Perform JOIN on item_id."],
        hints: "Write: `SELECT sales_records.id AS sale_id, items.name, items.price FROM sales_records JOIN items ON sales_records.item_id = items.id;`", expectedQuery: "SELECT sales_records.id AS sale_id, items.name, items.price FROM sales_records JOIN items ON sales_records.item_id = items.id;", keywords: ["join", "on", "sales_records", "items"], editorDefault: "-- Sales revenue details join\n"
    },
    {
        id: 40, course: "Dojo_SQL_I", chapter: "1. Analyzing a Fashion Site Database", title: "Daily Analysis", level: "L1: Fashion Site Analysis", category: "Dojo SQL I",
        slides: [{ title: "Daily Sales Counts", description: "Group sales by purchased date to track volumes." }],
        instructions: "Find how many sales occurred each day. Select the `purchased_at` column and the total count of sales (aliased as `sales_count`) from the `sales_records` table, grouped by `purchased_at`.",
        goals: ["Select purchased_at and COUNT(*) AS sales_count.", "Group by purchased_at."],
        hints: "Write: `SELECT purchased_at, COUNT(*) AS sales_count FROM sales_records GROUP BY purchased_at;`", expectedQuery: "SELECT purchased_at, COUNT(*) AS sales_count FROM sales_records GROUP BY purchased_at;", keywords: ["group", "by", "count", "sales_records"], editorDefault: "-- Daily sales count totals\n"
    },
    {
        id: 41, course: "Dojo_SQL_I", chapter: "1. Analyzing a Fashion Site Database", title: "Complex User Data", level: "L1: Fashion Site Analysis", category: "Dojo SQL I",
        slides: [{ title: "Segmenting Age limits", description: "Segment demographics counts using comparative groupings." }],
        instructions: "Find the average age of users grouped by gender. Select `gender` and the average of the `age` column (aliased as `average_age`) from the `users` table, grouped by `gender`.",
        goals: ["Select gender and AVG(age) AS average_age.", "Group by gender."],
        hints: "Write: `SELECT gender, AVG(age) AS average_age FROM users GROUP BY gender;`", expectedQuery: "SELECT gender, AVG(age) AS average_age FROM users GROUP BY gender;", keywords: ["group", "by", "avg", "users"], editorDefault: "-- Average age by gender\n"
    },
    {
        id: 42, course: "Dojo_SQL_I", chapter: "1. Analyzing a Fashion Site Database", title: "Complex Product Data Analysis", level: "L1: Fashion Site Analysis", category: "Dojo SQL I",
        slides: [{ title: "Dojo Graduation", description: "Perform a complex grouped join in our final Dojo clothing query!" }],
        instructions: "Calculate total revenue generated for each product item. Select the item `name` from the `items` table (aliased as `item_name`) and the sum of `price` (aliased as `total_revenue`) by joining `sales_records` to `items` on item IDs. Group the final records by the item `name` and sort by `total_revenue` in descending order.",
        goals: ["Select items.name AS item_name.", "Select SUM(items.price) AS total_revenue.", "JOIN sales_records and items.", "Group by items.name, and sort by total_revenue DESC."],
        hints: "Write: \n`SELECT items.name AS item_name, SUM(items.price) AS total_revenue FROM sales_records JOIN items ON sales_records.item_id = items.id GROUP BY items.name ORDER BY total_revenue DESC;`", expectedQuery: "SELECT items.name AS item_name, SUM(items.price) AS total_revenue FROM sales_records JOIN items ON sales_records.item_id = items.id GROUP BY items.name ORDER BY total_revenue DESC;", keywords: ["join", "on", "group", "by", "order", "sales_records", "items"], editorDefault: "-- Complete Dojo SQL I graduation query!\n"
    },

    // ==========================================
    // ============= SQL IV COURSE =============
    // ==========================================
    {
        id: 43, course: "SQL_IV", chapter: "1. Adding, Updating, and Deleting Data", title: "INSERT", level: "L1: Write Commands", category: "SQL IV",
        slides: [
            { title: "Inserting New Rows", description: "To add a new row of data into a database table, we use the `INSERT INTO` command. Think of `INSERT INTO` like inserting a <strong>brand new sheet of paper</strong> (a row) into your database table's file cabinet drawer!", code: `<span class="keyword">INSERT INTO</span> <span class="table">table_name</span> (col_1, col_2)\n<span class="keyword">VALUES</span> (value_1, value_2);`, bullets: ["The columns list defines which fields to fill.", "The `VALUES` list defines what data goes into those fields in exact matching order.", "💡 <strong>Interview Edge</strong>: Database engines enforce strict data constraints (e.g. `NOT NULL`, `FOREIGN KEY`, or data types) on writes. If an `INSERT` statement violates even a single constraint, the database engine rolls back the entire operation to protect database health!"] }
        ],
        instructions: "Let's log a new food purchase made by Sato. Insert a record into the `purchases` table with: `id` = `14`, `name` = `'Cookie'`, `price` = `150`, `category` = `'Food'`, `purchased_at` = `'2025-05-19'`, and `character_name` = `'Sato'`.",
        goals: ["Use the INSERT INTO purchases command.", "Feed correct values for id, name, price, category, purchased_at, and character_name."],
        hints: "Write: `INSERT INTO purchases (id, name, price, category, purchased_at, character_name) VALUES (14, 'Cookie', 150, 'Food', '2025-05-19', 'Sato');`", expectedQuery: "INSERT INTO purchases (id, name, price, category, purchased_at, character_name) VALUES (14, 'Cookie', 150, 'Food', '2025-05-19', 'Sato');", keywords: ["insert", "into", "purchases", "values"], editorDefault: "-- Add new record to purchases\n"
    },
    {
        id: 44, course: "SQL_IV", chapter: "1. Adding, Updating, and Deleting Data", title: "UPDATE", level: "L1: Write Commands", category: "SQL IV",
        slides: [
            { title: "Updating Cell Values", description: "To modify existing records inside a table, we use the `UPDATE` command. Think of `UPDATE` like pulling out a pencil and <strong>erasing/rewriting specific cell values</strong> on sheets of paper inside your file cabinet!", code: `<span class="keyword">UPDATE</span> <span class="table">table_name</span>\n<span class="keyword">SET</span> <span class="column">column_name</span> = value\n<span class="keyword">WHERE</span> condition;`, bullets: ["`SET` specifies which column to change and what its new value is.", "⚠️ <strong>Interview Gotcha (CRITICAL WARNING!)</strong>: Always double-check your `WHERE` filter! If you omit `WHERE` in an `UPDATE` statement, <strong>EVERY single row in the database will be modified</strong> to the new value! This is a massive production hazard tested in every interview."] }
        ],
        instructions: "Correct the price of sneakers (they were marked incorrectly in the logs). Update the `purchases` table, setting the `price` to `7500` where the `id` is exactly `5`.",
        goals: ["Use the UPDATE purchases command.", "Set price = 7500.", "Apply WHERE id = 5 filter."],
        hints: "Write: `UPDATE purchases SET price = 7500 WHERE id = 5;`", expectedQuery: "UPDATE purchases SET price = 7500 WHERE id = 5;", keywords: ["update", "set", "where", "purchases"], editorDefault: "-- Update price cell value\n"
    },
    {
        id: 45, course: "SQL_IV", chapter: "1. Adding, Updating, and Deleting Data", title: "DELETE", level: "L1: Write Commands", category: "SQL IV",
        slides: [
            { title: "Deleting Outdated Rows", description: "To remove rows from a database table, we use the `DELETE` command. Think of `DELETE` like pulling matching sheets of paper out of the file drawer and throwing them into the <strong>waste basket</strong>!", code: `<span class="keyword">DELETE FROM</span> <span class="table">table_name</span>\n<span class="keyword">WHERE</span> condition;`, bullets: ["`DELETE FROM table_name` tells the database which table to remove rows from.", "⚠️ <strong>Interview Gotcha (CRITICAL WARNING!)</strong>: If you omit the `WHERE` filter in a `DELETE` query, <strong>every single record in the table will be deleted</strong>! Senior engineers always run `SELECT *` first using their filter to confirm exactly which rows will be affected before committing a `DELETE`!"] }
        ],
        instructions: "Remove the duplicate Coffee purchase made by Sato at ID 7. Delete the record from the `purchases` table where `id` is exactly `7`.",
        goals: ["Use the DELETE FROM purchases command.", "Apply WHERE id = 7 filter."],
        hints: "Write: `DELETE FROM purchases WHERE id = 7;`", expectedQuery: "DELETE FROM purchases WHERE id = 7;", keywords: ["delete", "from", "where", "purchases"], editorDefault: "-- Delete record from purchases\n"
    },
    {
        id: 46, course: "SQL_IV", chapter: "2. Solidifying Your Skills", title: "Practicing What You've Learned", level: "L2: Solidifying Skills", category: "SQL IV",
        slides: [
            { title: "SQL IV Final Challenge", description: "Let's perform a final database maintenance task! Write commands require strict focus on details, syntax rules, and safety filters.", bullets: ["Always verify your target columns and tables exist.", "Verify safety filters like `WHERE` are strictly set to avoid wiping data."] }
        ],
        instructions: "Clean up our catalog by deleting the tote bag purchase made by Baby Ninja which has no price. Delete the record from the `purchases` table where `id` is exactly `13`.",
        goals: ["Use the DELETE FROM purchases command.", "Wipe the record where id = 13."],
        hints: "Write: `DELETE FROM purchases WHERE id = 13;`", expectedQuery: "DELETE FROM purchases WHERE id = 13;", keywords: ["delete", "where", "purchases"], editorDefault: "-- Final SQL IV maintenance\n"
    },

    // ==========================================
    // ============= SQL V COURSE =============
    // ==========================================
    {
        id: 47, course: "SQL_V", chapter: "1. Advanced Conditional Logic", title: "CASE WHEN (Conditional Queries)", level: "L1: Advanced Conditional Logic", category: "SQL V",
        slides: [
            { title: "Smart Conditional Logic with CASE", description: "What if you want to categorize data or assign custom labels based on values? Use the `CASE` statement! Think of `CASE` like a **smart sorting gate** at an amusement park that checks a visitor's height or age and assigns them to different colored queues!", code: `<span class="keyword">SELECT</span> name, price,\n       <span class="keyword">CASE WHEN</span> price >= 5000 <span class="keyword">THEN</span> <span class="string">'Premium'</span>\n            <span class="keyword">WHEN</span> price >= 1000 <span class="keyword">THEN</span> <span class="string">'Standard'</span>\n            <span class="keyword">ELSE</span> <span class="string">'Budget'</span>\n       <span class="keyword">END</span> <span class="keyword">AS</span> price_category\n<span class="keyword">FROM</span> purchases;`, bullets: ["`CASE` starts the conditional evaluation block, and `END` completes it.", "`WHEN` checks a condition, and `THEN` defines the label if the condition is met.", "`ELSE` acts as a default fallback for unmatched values.", "💡 <strong>Interview Edge</strong>: In technical interviews, `CASE WHEN` is frequently nested inside aggregate functions like `SUM(CASE WHEN...)` or `COUNT(CASE WHEN...)`. This allows you to perform **conditional aggregations**, pivot data, and build reports dynamically!"] }
        ],
        instructions: "Let's perform a pricing analysis of our purchases logs. Write a query to retrieve the `name`, `price`, and a new column `price_category` using a `CASE` statement. If `price >= 5000` return `'Premium'`, if `price >= 1000` return `'Standard'`, and for all other rows (or nulls) return `'Budget'`.",
        goals: ["Select the name and price columns.", "Use a CASE WHEN statement.", "Create price_category column using AS.", "Output correct labels 'Premium', 'Standard', and 'Budget'."],
        hints: "Write: `SELECT name, price, CASE WHEN price >= 5000 THEN 'Premium' WHEN price >= 1000 THEN 'Standard' ELSE 'Budget' END AS price_category FROM purchases;`", expectedQuery: "SELECT name, price, CASE WHEN price >= 5000 THEN 'Premium' WHEN price >= 1000 THEN 'Standard' ELSE 'Budget' END AS price_category FROM purchases;", keywords: ["case", "when", "then", "else", "end", "as", "purchases"], editorDefault: "-- Analyze prices with CASE WHEN\n"
    },
    {
        id: 48, course: "SQL_V", chapter: "2. Advanced Table Joins", title: "Self-Joins (Advanced Relationships)", level: "L2: Advanced Table Joins", category: "SQL V",
        slides: [
            { title: "Joining a Table to Itself", description: "What if you need to query relationships within a single dataset, like finding who reports to whom? Use a **self-join**! Think of a self-join like a **family tree reunion** where you match people in the same room based on who their parents are! By giving the same table two different virtual names (aliases), we can query them as if they were two separate tables.", code: `<span class="keyword">SELECT</span> emp.name <span class="keyword">AS</span> employee_name,\n       mgr.name <span class="keyword">AS</span> manager_name\n<span class="keyword">FROM</span> employees <span class="keyword">AS</span> emp\n<span class="keyword">JOIN</span> employees <span class="keyword">AS</span> mgr\n  <span class="keyword">ON</span> emp.manager_id = mgr.id;`, bullets: ["Self-joining means referencing a table twice in a single query.", "⚠️ <strong>Interview Gotcha</strong>: You **MUST** use explicit table aliases (like `emp` and `mgr`) when performing a self-join. Without aliases, the database engine cannot distinguish between the columns and will throw an ambiguous naming error!", "Self-joins are the standard way to query hierarchical or network relationships (org charts, nested categories, etc.)."] }
        ],
        instructions: "Let's organize our company org chart. Retrieve each employee's name (`emp.name` AS `employee_name`) along with their direct manager's name (`mgr.name` AS `manager_name`) by performing a self-join on the `employees` table ON `manager_id` matching the manager's `id`.",
        goals: ["Reference the employees table twice using aliases emp and mgr.", "Join ON emp.manager_id = mgr.id.", "Retrieve employee_name and manager_name."],
        hints: "Write: `SELECT emp.name AS employee_name, mgr.name AS manager_name FROM employees AS emp JOIN employees AS mgr ON emp.manager_id = mgr.id;`", expectedQuery: "SELECT emp.name AS employee_name, mgr.name AS manager_name FROM employees AS emp JOIN employees AS mgr ON emp.manager_id = mgr.id;", keywords: ["employees", "as", "emp", "mgr", "join", "on", "manager_id"], editorDefault: "-- Org chart self-join\n"
    },
    {
        id: 50, course: "SQL_VI", chapter: "1. CASE WHEN Mastery", title: "Multiple Conditions in CASE", level: "L1: CASE WHEN Mastery", category: "SQL VI",
        slides: [
            {
                title: "Branching with Multiple Conditions",
                description: "What if you need to check multiple conditions together, like combining ranges and categories? You can chain multiple `WHEN` clauses or combine them with logical operators like `AND` or `OR`! Think of it like a **multi-tiered airport check-in desk** that handles passengers based on both destination class AND baggage weight!",
                code: `<span class="keyword">SELECT</span> name, price,\n       <span class="keyword">CASE WHEN</span> category = <span class="string">'Electronics'</span> <span class="keyword">AND</span> price >= 10000 <span class="keyword">THEN</span> <span class="string">'Premium Electronics'</span>\n            <span class="keyword">WHEN</span> price >= 5000 <span class="keyword">THEN</span> <span class="string">'Expensive'</span>\n            <span class="keyword">ELSE</span> <span class="string">'Standard'</span>\n       <span class="keyword">END</span> <span class="keyword">AS</span> detailed_tier\n<span class="keyword">FROM</span> purchases;`,
                bullets: [
                    "Conditions are evaluated sequentially from top to bottom.",
                    "The first matching condition short-circuits subsequent tests.",
                    "💡 <strong>Interview Gotcha</strong>: Sequence conditions from most specific to most generic! If you list a generic range first, it will match early and override specific checks."
                ]
            }
        ],
        instructions: "Let's perform a product tier classification. Retrieve the `name`, `price`, and a new column `detailed_tier` using a `CASE` statement. If `category` is `'Electronics'` and `price >= 10000` return `'Premium Electronics'`. If `price >= 5000` return `'Expensive'`, and for all other records return `'Standard'`.",
        goals: ["Select the name and price columns.", "Use a CASE WHEN statement.", "Create detailed_tier column using AS.", "Return correct tier labels."],
        hints: "Write: `SELECT name, price, CASE WHEN category = 'Electronics' AND price >= 10000 THEN 'Premium Electronics' WHEN price >= 5000 THEN 'Expensive' ELSE 'Standard' END AS detailed_tier FROM purchases;`",
        expectedQuery: "SELECT name, price, CASE WHEN category = 'Electronics' AND price >= 10000 THEN 'Premium Electronics' WHEN price >= 5000 THEN 'Expensive' ELSE 'Standard' END AS detailed_tier FROM purchases;",
        keywords: ["case", "when", "then", "else", "end", "as", "purchases"],
        editorDefault: "-- Detailed product categories\n"
    },
    {
        id: 51, course: "SQL_VI", chapter: "1. CASE WHEN Mastery", title: "Conditional Aggregation (SUM + CASE)", level: "L1: CASE WHEN Mastery", category: "SQL VI",
        slides: [
            {
                title: "Spreadsheet Pivoting with SUM + CASE",
                description: "What if you want to calculate spend in different categories as separate columns instead of collapsing them into rows? Combine `SUM()` and `CASE`! Think of this like **sorting currency into separate cash register slots** (bills go to slot A, coins go to slot B) instead of throwing them all in one drawer!",
                code: `<span class="keyword">SELECT</span> character_name,\n       <span class="keyword">SUM</span>(<span class="keyword">CASE WHEN</span> category = <span class="string">'Food'</span> <span class="keyword">THEN</span> price <span class="keyword">ELSE</span> 0 <span class="keyword">END</span>) <span class="keyword">AS</span> food_spend,\n       <span class="keyword">SUM</span>(<span class="keyword">CASE WHEN</span> category = <span class="string">'Clothing'</span> <span class="keyword">THEN</span> price <span class="keyword">ELSE</span> 0 <span class="keyword">END</span>) <span class="keyword">AS</span> clothing_spend\n<span class="keyword">FROM</span> purchases\n<span class="keyword">GROUP BY</span> character_name;`,
                bullets: [
                    "CASE filters values within the SUM function.",
                    "If the category matches, its price is added; otherwise, it adds 0.",
                    "💡 <strong>Interview Special</strong>: This pattern is the universal standard in technical interviews for transforming 'long' data (multiple rows) into 'wide' data (pivot columns)!"
                ]
            }
        ],
        instructions: "Calculate how much each user has spent on Food vs Clothing. Retrieve the `character_name`, the sum of price where `category` is `'Food'` as `food_spend`, and the sum of price where `category` is `'Clothing'` as `clothing_spend` from `purchases`. Group the results by `character_name`.",
        goals: ["Aggregate using SUM(CASE WHEN...).", "Group by character_name.", "Define food_spend and clothing_spend columns."],
        hints: "Write: `SELECT character_name, SUM(CASE WHEN category = 'Food' THEN price ELSE 0 END) AS food_spend, SUM(CASE WHEN category = 'Clothing' THEN price ELSE 0 END) AS clothing_spend FROM purchases GROUP BY character_name;`",
        expectedQuery: "SELECT character_name, SUM(CASE WHEN category = 'Food' THEN price ELSE 0 END) AS food_spend, SUM(CASE WHEN category = 'Clothing' THEN price ELSE 0 END) AS clothing_spend FROM purchases GROUP BY character_name;",
        keywords: ["sum", "case", "when", "then", "else", "end", "group", "by"],
        editorDefault: "-- Group spend into custom category columns\n"
    },
    {
        id: 52, course: "SQL_VI", chapter: "1. CASE WHEN Mastery", title: "Pivot Count (COUNT + CASE)", level: "L1: CASE WHEN Mastery", category: "SQL VI",
        slides: [
            {
                title: "Conditional Counts with Nulls",
                description: "What if you want to count items selectively? Use `COUNT()` combined with `CASE`! Think of this like **making a checkmark on a clipboard** in different columns: for each row, you check if it meets the criteria and count it, otherwise you ignore it.",
                code: `<span class="keyword">SELECT</span> character_name,\n       <span class="keyword">COUNT</span>(<span class="keyword">CASE WHEN</span> price >= 1000 <span class="keyword">THEN</span> 1 <span class="keyword">END</span>) <span class="keyword">AS</span> premium_count,\n       <span class="keyword">COUNT</span>(<span class="keyword">CASE WHEN</span> price < 1000 <span class="keyword">THEN</span> 1 <span class="keyword">END</span>) <span class="keyword">AS</span> budget_count\n<span class="keyword">FROM</span> purchases\n<span class="keyword">GROUP BY</span> character_name;`,
                bullets: [
                    "Remember: COUNT() only counts non-NULL values!",
                    "When no ELSE is specified, CASE returns NULL for unmatched rows, which COUNT ignores.",
                    "💡 <strong>Interview Edge</strong>: You can return anything inside THEN (e.g. 1, 'yes', or the column itself). As long as it is not null, COUNT will increment by 1!"
                ]
            }
        ],
        instructions: "Let's count premium and budget items bought by each character. Retrieve the `character_name`, the count of rows where `price >= 1000` as `premium_count`, and the count of rows where `price < 1000` as `budget_count` from `purchases`. Group by `character_name`.",
        goals: ["Aggregate using COUNT(CASE WHEN...).", "Group by character_name.", "Define premium_count and budget_count columns."],
        hints: "Write: `SELECT character_name, COUNT(CASE WHEN price >= 1000 THEN 1 END) AS premium_count, COUNT(CASE WHEN price < 1000 THEN 1 END) AS budget_count FROM purchases GROUP BY character_name;`",
        expectedQuery: "SELECT character_name, COUNT(CASE WHEN price >= 1000 THEN 1 END) AS premium_count, COUNT(CASE WHEN price < 1000 THEN 1 END) AS budget_count FROM purchases GROUP BY character_name;",
        keywords: ["count", "case", "when", "then", "end", "group", "by"],
        editorDefault: "-- Count premium vs budget purchases\n"
    },
    {
        id: 53, course: "SQL_VI", chapter: "2. Common Table Expressions", title: "Introduction to CTEs (WITH)", level: "L2: Common Table Expressions", category: "SQL VI",
        slides: [
            {
                title: "Scratchpad Queries using CTEs",
                description: "Do subqueries make your SQL look messy? Use a **Common Table Expression (CTE)**! Think of a CTE like writing down a running sum on a **temporary scratchpad** first, and then using that calculated number in your final calculation!",
                code: `<span class="keyword">WITH</span> high_value_purchases <span class="keyword">AS</span> (\n    <span class="keyword">SELECT</span> * <span class="keyword">FROM</span> purchases\n    <span class="keyword">WHERE</span> price >= 5000\n)\n<span class="keyword">SELECT</span> name, price, character_name\n<span class="keyword">FROM</span> high_value_purchases;`,
                bullets: [
                    "CTEs start with the WITH keyword, naming a temporary result table.",
                    "The query inside the parentheses executes first and behaves like a real table.",
                    "💡 <strong>Interview Edge</strong>: Real-world queries span hundreds of lines. Interviewers expect you to use CTEs instead of subqueries to keep code structured, clean, and easy to review!"
                ]
            }
        ],
        instructions: "Simplify our search for premium catalog items. Write a query using a CTE named `high_value_purchases` that filters the `purchases` table where `price >= 5000`. In the main query, retrieve the `name`, `price`, and `character_name` from the `high_value_purchases` CTE.",
        goals: ["Use the WITH high_value_purchases AS (...) syntax.", "Filter price >= 5000 inside the CTE.", "Retrieve name, price, and character_name in the outer SELECT."],
        hints: "Write: `WITH high_value_purchases AS (SELECT * FROM purchases WHERE price >= 5000) SELECT name, price, character_name FROM high_value_purchases;`",
        expectedQuery: "WITH high_value_purchases AS (SELECT * FROM purchases WHERE price >= 5000) SELECT name, price, character_name FROM high_value_purchases;",
        keywords: ["with", "as", "select", "from", "where", "purchases"],
        editorDefault: "-- Write your first CTE here\n"
    },
    {
        id: 54, course: "SQL_VI", chapter: "2. Common Table Expressions", title: "CTEs for Multi-Step Calculations", level: "L2: Common Table Expressions", category: "SQL VI",
        slides: [
            {
                title: "Aggregations in Steps",
                description: "What if you want to filter data *after* performing an aggregation, but can't use HAVING easily? Run a multi-step calculation in a CTE! Think of this like **pre-grouping all matching test scores by classroom first**, and then selecting only the classrooms with high score totals.",
                code: `<span class="keyword">WITH</span> character_totals <span class="keyword">AS</span> (\n    <span class="keyword">SELECT</span> character_name, <span class="keyword">SUM</span>(price) <span class="keyword">AS</span> total_spend\n    <span class="keyword">FROM</span> purchases\n    <span class="keyword">GROUP BY</span> character_name\n)\n<span class="keyword">SELECT</span> character_name, total_spend\n<span class="keyword">FROM</span> character_totals\n<span class="keyword">WHERE</span> total_spend >= 15000;`,
                bullets: [
                    "Aggregate rows in the CTE to compute individual spend totals.",
                    "Filter on the aggregated column in the outer query's WHERE clause.",
                    "💡 <strong>Interview Edge</strong>: Standard SQL blocks you from using aggregates in the WHERE clause directly. CTEs cleanly sidestep this by turning the aggregate output into a simple column!"
                ]
            }
        ],
        instructions: "Let's find high-spending customers. Write a CTE named `character_totals` that aggregates the total spend (`SUM(price) AS total_spend`) for each `character_name` from the `purchases` table. In the main query, select `character_name` and `total_spend` from the CTE, filtering for users whose `total_spend >= 15000`.",
        goals: ["Define a CTE named character_totals.", "Use SUM(price) AS total_spend grouped by character_name inside.", "Filter total_spend >= 15000 in the outer query."],
        hints: "Write: `WITH character_totals AS (SELECT character_name, SUM(price) AS total_spend FROM purchases GROUP BY character_name) SELECT character_name, total_spend FROM character_totals WHERE total_spend >= 15000;`",
        expectedQuery: "WITH character_totals AS (SELECT character_name, SUM(price) AS total_spend FROM purchases GROUP BY character_name) SELECT character_name, total_spend FROM character_totals WHERE total_spend >= 15000;",
        keywords: ["with", "as", "sum", "group", "by", "where"],
        editorDefault: "-- Multi-step filter with CTE\n"
    },
    {
        id: 55, course: "SQL_VI", chapter: "2. Common Table Expressions", title: "Chaining Multiple CTEs", level: "L2: Common Table Expressions", category: "SQL VI",
        slides: [
            {
                title: "Sequential Assembly Lines",
                description: "What if you need to calculate intermediate steps sequentially? Chain multiple CTEs! Think of this like **an assembly line** where station A filters raw records, feeds them to station B to perform calculations, which feeds the final query inspector!",
                code: `<span class="keyword">WITH</span> food_purchases <span class="keyword">AS</span> (\n    <span class="keyword">SELECT</span> * <span class="keyword">FROM</span> purchases\n    <span class="keyword">WHERE</span> category = <span class="string">'Food'</span>\n),\nhigh_food <span class="keyword">AS</span> (\n    <span class="keyword">SELECT</span> * <span class="keyword">FROM</span> food_purchases\n    <span class="keyword">WHERE</span> price >= 400\n)\n<span class="keyword">SELECT</span> name, price, character_name\n<span class="keyword">FROM</span> high_food;`,
                bullets: [
                    "Separate multiple CTE definitions with a comma.",
                    "Use the WITH keyword only once at the absolute beginning of the query.",
                    "The second CTE can directly reference the first CTE!"
                ]
            }
        ],
        instructions: "Let's isolate high-value food items. Write a query chaining two CTEs: `food_purchases` (select all columns from `purchases` where `category = 'Food'`), and `high_food` (select all columns from `food_purchases` where `price >= 400`). In the main query, select `name`, `price`, and `character_name` from the `high_food` CTE.",
        goals: ["Define two chained CTEs using comma separation.", "Use WITH only once.", "Query from the final high_food CTE."],
        hints: "Write: `WITH food_purchases AS (SELECT * FROM purchases WHERE category = 'Food'), high_food AS (SELECT * FROM food_purchases WHERE price >= 400) SELECT name, price, character_name FROM high_food;`",
        expectedQuery: "WITH food_purchases AS (SELECT * FROM purchases WHERE category = 'Food'), high_food AS (SELECT * FROM food_purchases WHERE price >= 400) SELECT name, price, character_name FROM high_food;",
        keywords: ["with", "as", "select", "from", "where", "purchases"],
        editorDefault: "-- Chaining multiple CTEs\n"
    },
    {
        id: 56, course: "SQL_VI", chapter: "2. Common Table Expressions", title: "Joining CTEs with Tables", level: "L2: Common Table Expressions", category: "SQL VI",
        slides: [
            {
                title: "Joining Temporary Tables",
                description: "Since CTEs behave like standard database tables, you can join them to raw tables using standard `JOIN` syntax! Think of this like **matching your dynamic, handwritten clipboard summaries** back to printed catalog books to retrieve extra details.",
                code: `<span class="keyword">WITH</span> emp_counts <span class="keyword">AS</span> (\n    <span class="keyword">SELECT</span> manager_id, <span class="keyword">COUNT</span>(*) <span class="keyword">AS</span> direct_reports\n    <span class="keyword">FROM</span> employees\n    <span class="keyword">GROUP BY</span> manager_id\n)\n<span class="keyword">SELECT</span> emp.name <span class="keyword">AS</span> manager_name, ec.direct_reports\n<span class="keyword">FROM</span> employees <span class="keyword">AS</span> emp\n<span class="keyword">JOIN</span> emp_counts <span class="keyword">AS</span> ec\n  <span class="keyword">ON</span> emp.id = ec.manager_id;`,
                bullets: [
                    "Aggregate data within a CTE, then join it to a physical table.",
                    "Use table aliases to resolve column references clearly.",
                    "Ideal for displaying raw, detailed rows alongside group aggregates."
                ]
            }
        ],
        instructions: "Let's find the report metrics for managers. Write a CTE named `emp_counts` that counts rows grouped by `manager_id` (`COUNT(*) AS direct_reports`) from the `employees` table. In the main query, perform an `INNER JOIN` between `employees` (aliased as `emp`) and the `emp_counts` CTE (aliased as `ec`) on the manager's ID (`emp.id = ec.manager_id`) and retrieve the manager's name (`emp.name` AS `manager_name`) and `direct_reports` count.",
        goals: ["Define a CTE named emp_counts.", "Aggregate COUNT(*) AS direct_reports grouped by manager_id.", "Join employees AS emp to the CTE ON emp.id = ec.manager_id."],
        hints: "Write: `WITH emp_counts AS (SELECT manager_id, COUNT(*) AS direct_reports FROM employees GROUP BY manager_id) SELECT emp.name AS manager_name, ec.direct_reports FROM employees AS emp JOIN emp_counts AS ec ON emp.id = ec.manager_id;`",
        expectedQuery: "WITH emp_counts AS (SELECT manager_id, COUNT(*) AS direct_reports FROM employees GROUP BY manager_id) SELECT emp.name AS manager_name, ec.direct_reports FROM employees AS emp JOIN emp_counts AS ec ON emp.id = ec.manager_id;",
        keywords: ["with", "as", "count", "join", "on", "manager_id"],
        editorDefault: "-- Join a CTE to employees table\n"
    },
    {
        id: 57, course: "SQL_VI", chapter: "2. Common Table Expressions", title: "Analytical Reports with CTEs", level: "L2: Common Table Expressions", category: "SQL VI",
        slides: [
            {
                title: "Advanced Baseline Analytics",
                description: "Want to compare individual rows against global baseline values? Use a CTE to isolate the baseline stat first! Think of this like **determining the school-wide grade point average on a scratchpad**, and then printing it next to every student's individual grades to show their deviation.",
                code: `<span class="keyword">WITH</span> average_spend <span class="keyword">AS</span> (\n    <span class="keyword">SELECT</span> <span class="keyword">AVG</span>(price) <span class="keyword">AS</span> avg_price <span class="keyword">FROM</span> purchases\n)\n<span class="keyword">SELECT</span> p.name, p.price, round(p.price - a.avg_price, 2) <span class="keyword">AS</span> diff_from_average\n<span class="keyword">FROM</span> purchases <span class="keyword">AS</span> p\n<span class="keyword">CROSS JOIN</span> average_spend <span class="keyword">AS</span> a\n<span class="keyword">WHERE</span> p.price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "A single-row baseline CTE can be combined with all rows using CROSS JOIN.",
                    "Use standard math operators to find differences between individual fields and baseline CTE values.",
                    "Use round() to clean up trailing decimal averages."
                ]
            }
        ],
        instructions: "Let's perform a pricing variance analysis. Create a CTE named `average_spend` containing the average price of all purchases (`AVG(price) AS avg_price`) from the `purchases` table. In the main query, select `p.name`, `p.price`, and the rounded difference from average (`round(p.price - a.avg_price, 2) AS diff_from_average`) by cross-joining `purchases` (aliased as `p`) and the `average_spend` CTE (aliased as `a`). Exclude rows where `p.price` is null.",
        goals: ["Define average_spend CTE calculating AVG(price) AS avg_price.", "Cross join purchases AS p to average_spend AS a.", "Calculate round(p.price - a.avg_price, 2) AS diff_from_average."],
        hints: "Write: `WITH average_spend AS (SELECT AVG(price) AS avg_price FROM purchases) SELECT p.name, p.price, round(p.price - a.avg_price, 2) AS diff_from_average FROM purchases AS p CROSS JOIN average_spend AS a WHERE p.price IS NOT NULL;`",
        expectedQuery: "WITH average_spend AS (SELECT AVG(price) AS avg_price FROM purchases) SELECT p.name, p.price, round(p.price - a.avg_price, 2) AS diff_from_average FROM purchases AS p CROSS JOIN average_spend AS a WHERE p.price IS NOT NULL;",
        keywords: ["with", "as", "avg", "cross", "join", "round"],
        editorDefault: "-- Analyze spending deviation from average\n"
    },
    {
        id: 58, course: "SQL_VII", chapter: "1. Ranking Window Functions", title: "ROW_NUMBER() OVER()", level: "L1: Ranking Window Functions", category: "SQL VII",
        slides: [
            {
                title: "Sequential Row Numbering",
                description: "What if you want to assign a rank or index to rows without collapsing them? Use a **Window Function**! Think of `ROW_NUMBER()` like **handing out sequential, unique tickets** (1, 2, 3...) to customers standing in a single, ordered queue!",
                code: `<span class="keyword">SELECT</span> name, price,\n       <span class="keyword">ROW_NUMBER</span>() <span class="keyword">OVER</span>(<span class="keyword">ORDER BY</span> price <span class="keyword">DESC</span>) <span class="keyword">AS</span> price_rank\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "Window functions use the OVER() clause to define row processing.",
                    "ROW_NUMBER() assigns a sequential integer starting at 1 based on ORDER BY.",
                    "💡 <strong>Interview Edge</strong>: Window functions process row-level evaluations *without collapsing data*. Unlike GROUP BY, all raw rows are kept fully intact!"
                ]
            }
        ],
        instructions: "Let's index our catalog items from most expensive to cheapest. Select the `name`, `price`, and a sequential rank `price_rank` using `ROW_NUMBER() OVER(ORDER BY price DESC)`. Exclude rows where `price` is null.",
        goals: ["Select name and price.", "Use ROW_NUMBER() OVER(ORDER BY price DESC).", "Aliased as price_rank.", "Filter WHERE price IS NOT NULL."],
        hints: "Write: `SELECT name, price, ROW_NUMBER() OVER(ORDER BY price DESC) AS price_rank FROM purchases WHERE price IS NOT NULL;`",
        expectedQuery: "SELECT name, price, ROW_NUMBER() OVER(ORDER BY price DESC) AS price_rank FROM purchases WHERE price IS NOT NULL;",
        keywords: ["row_number", "over", "order", "by", "desc"],
        editorDefault: "-- Number catalog items sequentially\n"
    },
    {
        id: 59, course: "SQL_VII", chapter: "1. Ranking Window Functions", title: "PARTITION BY (Group Numbering)", level: "L1: Ranking Window Functions", category: "SQL VII",
        slides: [
            {
                title: "Sectional Queue Numbering",
                description: "What if you want to reset your row indices back to 1 for each different group? Add `PARTITION BY`! Think of this like **sequential ticketing, but starting back at 1 for each separate checkout line** (e.g. food line gets tickets 1, 2, 3... clothing line gets tickets 1, 2, 3...)!",
                code: `<span class="keyword">SELECT</span> name, category, price,\n       <span class="keyword">ROW_NUMBER</span>() <span class="keyword">OVER</span>(<span class="keyword">PARTITION BY</span> category <span class="keyword">ORDER BY</span> price <span class="keyword">DESC</span>) <span class="keyword">AS</span> category_rank\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "PARTITION BY divides the rows into isolated processing groups.",
                    "ORDER BY sorts rows *inside* each partition individually.",
                    "The index counter automatically resets back to 1 for each new partition."
                ]
            }
        ],
        instructions: "Let's rank items inside their respective categories. Select the `name`, `category`, `price`, and a new column `category_rank` using a partitioned row numbering window function: `ROW_NUMBER() OVER(PARTITION BY category ORDER BY price DESC)`. Filter out null prices.",
        goals: ["Select name, category, price.", "Use ROW_NUMBER() OVER(PARTITION BY category ORDER BY price DESC).", "Aliased as category_rank."],
        hints: "Write: `SELECT name, category, price, ROW_NUMBER() OVER(PARTITION BY category ORDER BY price DESC) AS category_rank FROM purchases WHERE price IS NOT NULL;`",
        expectedQuery: "SELECT name, category, price, ROW_NUMBER() OVER(PARTITION BY category ORDER BY price DESC) AS category_rank FROM purchases WHERE price IS NOT NULL;",
        keywords: ["partition", "by", "row_number", "over", "order", "by", "desc"],
        editorDefault: "-- Partitioned row numbering\n"
    },
    {
        id: 60, course: "SQL_VII", chapter: "1. Ranking Window Functions", title: "Handling Ties with RANK()", level: "L1: Ranking Window Functions", category: "SQL VII",
        slides: [
            {
                title: "Ranking with Gaps",
                description: "What if multiple items have the exact same price? Use `RANK()`! Think of `RANK()` like **Olympic sports scoring** where two people tie for silver (2nd), and the next competitor skips 3rd place entirely and gets copper (4th place)!",
                code: `<span class="keyword">SELECT</span> name, price,\n       <span class="keyword">RANK</span>() <span class="keyword">OVER</span>(<span class="keyword">ORDER BY</span> price <span class="keyword">DESC</span>) <span class="keyword">AS</span> price_rank\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "RANK() assigns identical ranks to duplicate values.",
                    "Subsequent ranks are skipped, creating rank numbering 'gaps'.",
                    "If two rows tie at rank 2, the next row is assigned rank 4."
                ]
            }
        ],
        instructions: "Let's rank our purchases while honoring ties with gaps. Select the `name`, `price`, and a ranking column `price_rank` using `RANK() OVER(ORDER BY price DESC)`. Filter out null prices.",
        goals: ["Select name and price.", "Use RANK() OVER(ORDER BY price DESC).", "Aliased as price_rank."],
        hints: "Write: `SELECT name, price, RANK() OVER(ORDER BY price DESC) AS price_rank FROM purchases WHERE price IS NOT NULL;`",
        expectedQuery: "SELECT name, price, RANK() OVER(ORDER BY price DESC) AS price_rank FROM purchases WHERE price IS NOT NULL;",
        keywords: ["rank", "over", "order", "by", "desc"],
        editorDefault: "-- Rank items with ties and gaps\n"
    },
    {
        id: 61, course: "SQL_VII", chapter: "1. Ranking Window Functions", title: "Dense Ranks with DENSE_RANK()", level: "L1: Ranking Window Functions", category: "SQL VII",
        slides: [
            {
                title: "Ranking without Gaps",
                description: "What if you want to rank tied items *without* skipping any numbers? Use `DENSE_RANK()`! Think of this like **high school grading levels** where two students tie for silver tier (2nd), and the very next student gets bronze tier (3rd place) - no tiers are ever skipped!",
                code: `<span class="keyword">SELECT</span> name, price,\n       <span class="keyword">DENSE_RANK</span>() <span class="keyword">OVER</span>(<span class="keyword">ORDER BY</span> price <span class="keyword">DESC</span>) <span class="keyword">AS</span> dense_price_rank\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "DENSE_RANK() assigns identical numbers to tied values.",
                    "No ranks are skipped, ensuring a contiguous sequence of ranks.",
                    "💡 <strong>Interview Gotcha</strong>: Always ask the interviewer whether ties should skip ranks (RANK) or preserve dense sequences (DENSE_RANK)!"
                ]
            }
        ],
        instructions: "Let's rank purchases using dense numbers. Select the `name`, `price`, and rank `dense_price_rank` using `DENSE_RANK() OVER(ORDER BY price DESC)`. Exclude null prices.",
        goals: ["Select name and price.", "Use DENSE_RANK() OVER(ORDER BY price DESC).", "Aliased as dense_price_rank."],
        hints: "Write: `SELECT name, price, DENSE_RANK() OVER(ORDER BY price DESC) AS dense_price_rank FROM purchases WHERE price IS NOT NULL;`",
        expectedQuery: "SELECT name, price, DENSE_RANK() OVER(ORDER BY price DESC) AS dense_price_rank FROM purchases WHERE price IS NOT NULL;",
        keywords: ["dense_rank", "over", "order", "by", "desc"],
        editorDefault: "-- Dense ranks without gaps\n"
    },
    {
        id: 62, course: "SQL_VII", chapter: "2. Value Window Functions", title: "Offset LAG() OVER()", level: "L2: Value Window Functions", category: "SQL VII",
        slides: [
            {
                title: "Querying Previous Rows",
                description: "What if you want to compare a row's value to the row immediately preceding it? Use `LAG()`! Think of `LAG()` like **asking the person directly in front of you** in the checkout line what their item cost was, so you can compare spends!",
                code: `<span class="keyword">SELECT</span> name, purchased_at, price,\n       <span class="keyword">LAG</span>(price) <span class="keyword">OVER</span>(<span class="keyword">ORDER BY</span> purchased_at) <span class="keyword">AS</span> prev_price\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "LAG(column) retrieves the value from N rows prior (default is 1).",
                    "ORDER BY defines which direction 'prior' actually points.",
                    "💡 <strong>Interview Edge</strong>: Essential for time-series analysis (comparing this month's revenue to last month's, or calculating transaction speeds)!"
                ]
            }
        ],
        instructions: "Let's compare transaction flows chronologically. Select the `name`, `purchased_at`, `price`, and the price of the preceding purchase `prev_price` using `LAG(price) OVER(ORDER BY purchased_at)`. Filter out null prices.",
        goals: ["Select name, purchased_at, price.", "Use LAG(price) OVER(ORDER BY purchased_at).", "Aliased as prev_price."],
        hints: "Write: `SELECT name, purchased_at, price, LAG(price) OVER(ORDER BY purchased_at) AS prev_price FROM purchases WHERE price IS NOT NULL;`",
        expectedQuery: "SELECT name, purchased_at, price, LAG(price) OVER(ORDER BY purchased_at) AS prev_price FROM purchases WHERE price IS NOT NULL;",
        keywords: ["lag", "over", "order", "by", "purchased_at"],
        editorDefault: "-- Access previous row values\n"
    },
    {
        id: 63, course: "SQL_VII", chapter: "2. Value Window Functions", title: "Offset LEAD() OVER()", level: "L2: Value Window Functions", category: "SQL VII",
        slides: [
            {
                title: "Querying Succeeding Rows",
                description: "What if you want to query values from the row immediately *after* the current row? Use `LEAD()`! Think of `LEAD()` like **asking the person directly behind you** in the queue what their purchase price is!",
                code: `<span class="keyword">SELECT</span> name, purchased_at, price,\n       <span class="keyword">LEAD</span>(price) <span class="keyword">OVER</span>(<span class="keyword">ORDER BY</span> purchased_at) <span class="keyword">AS</span> next_price\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "LEAD(column) retrieves the value from N rows ahead (default is 1).",
                    "The very last row returns NULL because there is no succeeding row.",
                    "Complements LAG perfectly for time-offset delta comparisons."
                ]
            }
        ],
        instructions: "Let's query chronologically succeeding prices. Select the `name`, `purchased_at`, `price`, and the price of the next purchase `next_price` using `LEAD(price) OVER(ORDER BY purchased_at)`. Exclude null prices.",
        goals: ["Select name, purchased_at, price.", "Use LEAD(price) OVER(ORDER BY purchased_at).", "Aliased as next_price."],
        hints: "Write: `SELECT name, purchased_at, price, LEAD(price) OVER(ORDER BY purchased_at) AS next_price FROM purchases WHERE price IS NOT NULL;`",
        expectedQuery: "SELECT name, purchased_at, price, LEAD(price) OVER(ORDER BY purchased_at) AS next_price FROM purchases WHERE price IS NOT NULL;",
        keywords: ["lead", "over", "order", "by", "purchased_at"],
        editorDefault: "-- Access next row values\n"
    },
    {
        id: 64, course: "SQL_VII", chapter: "3. Aggregates with OVER()", title: "Cumulative sums (SUM OVER)", level: "L3: Aggregates with OVER()", category: "SQL VII",
        slides: [
            {
                title: "Cumulative Running Totals",
                description: "What if you want to track a cumulative running total across rows over time? Add `SUM() OVER()`! Think of a running total like **a snowball rolling down a hill**, packing on more snow (and growing larger) with every foot it travels!",
                code: `<span class="keyword">SELECT</span> purchased_at, name, price,\n       <span class="keyword">SUM</span>(price) <span class="keyword">OVER</span>(<span class="keyword">ORDER BY</span> purchased_at) <span class="keyword">AS</span> running_total\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "SUM(column) OVER(ORDER BY sort_column) calculates a cumulative running total.",
                    "For each row, it adds the current price to the sum of all preceding rows.",
                    "Excellent for tracking overall company-wide cash flow chronologically."
                ]
            }
        ],
        instructions: "Let's track a cumulative cash ledger. Select the `purchased_at`, `name`, `price`, and the cumulative spend `running_total` using `SUM(price) OVER(ORDER BY purchased_at)`. Filter out null prices.",
        goals: ["Select purchased_at, name, price.", "Use SUM(price) OVER(ORDER BY purchased_at).", "Aliased as running_total."],
        hints: "Write: `SELECT purchased_at, name, price, SUM(price) OVER(ORDER BY purchased_at) AS running_total FROM purchases WHERE price IS NOT NULL;`",
        expectedQuery: "SELECT purchased_at, name, price, SUM(price) OVER(ORDER BY purchased_at) AS running_total FROM purchases WHERE price IS NOT NULL;",
        keywords: ["sum", "over", "order", "by", "purchased_at"],
        editorDefault: "-- Calculate chronological running totals\n"
    },
    {
        id: 65, course: "SQL_VII", chapter: "3. Aggregates with OVER()", title: "Partitioned Running Totals", level: "L3: Aggregates with OVER()", category: "SQL VII",
        slides: [
            {
                title: "Dynamic Segmented Cash Flow",
                description: "What if you want to track individual running totals for different segments? Combine `PARTITION BY` and `ORDER BY`! Think of this like **two snowballs rolling down two different slopes** - tracking Ken's cumulative spend in one partition, and Sato's in another!",
                code: `<span class="keyword">SELECT</span> character_name, purchased_at, name, price,\n       <span class="keyword">SUM</span>(price) <span class="keyword">OVER</span>(<span class="keyword">PARTITION BY</span> character_name <span class="keyword">ORDER BY</span> purchased_at) <span class="keyword">AS</span> user_running_total\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "PARTITION BY segment isolates the running total scope to that group.",
                    "ORDER BY dictates the chronological sequence of accumulation inside each group.",
                    "Perfect for customer portals to display individual order histories."
                ]
            }
        ],
        instructions: "Let's segment our cumulative spends. Select the `character_name`, `purchased_at`, `name`, `price`, and the partitioned running total `user_running_total` using `SUM(price) OVER(PARTITION BY character_name ORDER BY purchased_at)`. Filter out null prices.",
        goals: ["Select character_name, purchased_at, name, price.", "Use SUM(price) OVER(PARTITION BY character_name ORDER BY purchased_at).", "Aliased as user_running_total."],
        hints: "Write: `SELECT character_name, purchased_at, name, price, SUM(price) OVER(PARTITION BY character_name ORDER BY purchased_at) AS user_running_total FROM purchases WHERE price IS NOT NULL;`",
        expectedQuery: "SELECT character_name, purchased_at, name, price, SUM(price) OVER(PARTITION BY character_name ORDER BY purchased_at) AS user_running_total FROM purchases WHERE price IS NOT NULL;",
        keywords: ["partition", "by", "sum", "over", "order", "by"],
        editorDefault: "-- Segmented running totals\n"
    },
    {
        id: 66, course: "SQL_VII", chapter: "3. Aggregates with OVER()", title: "Moving Average (AVG OVER)", level: "L3: Aggregates with OVER()", category: "SQL VII",
        slides: [
            {
                title: "Frame Shifting Rolling Averages",
                description: "Want to calculate rolling averages over a specific shifting window (e.g. 3-day average)? Add a frame clause! Think of this like **a moving spotlight** that shines only on the current customer and the two customers immediately in front of them, calculating their average height!",
                code: `<span class="keyword">SELECT</span> purchased_at, name, price,\n       <span class="keyword">AVG</span>(price) <span class="keyword">OVER</span>(<span class="keyword">ORDER BY</span> purchased_at <span class="keyword">ROWS BETWEEN</span> 2 <span class="keyword">PRECEDING AND CURRENT ROW</span>) <span class="keyword">AS</span> rolling_avg\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "ROWS BETWEEN specifies the window frame boundaries.",
                    "2 PRECEDING AND CURRENT ROW scopes the aggregate to a 3-row subset.",
                    "💡 <strong>Interview Gotcha</strong>: If you omit the frame clause, many SQL engines default to UNBOUNDED PRECEDING, which totals up everything, instead of a moving window!"
                ]
            }
        ],
        instructions: "Let's perform a rolling average analysis of purchase expenditures. Select the `purchased_at`, `name`, `price`, and a 3-row shifting average `rolling_avg` using `AVG(price) OVER(ORDER BY purchased_at ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)`. Filter out null prices.",
        goals: ["Select purchased_at, name, price.", "Use AVG(price) OVER(ORDER BY purchased_at ROWS BETWEEN 2 PRECEDING AND CURRENT ROW).", "Aliased as rolling_avg."],
        hints: "Write: `SELECT purchased_at, name, price, AVG(price) OVER(ORDER BY purchased_at ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS rolling_avg FROM purchases WHERE price IS NOT NULL;`",
        expectedQuery: "SELECT purchased_at, name, price, AVG(price) OVER(ORDER BY purchased_at ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS rolling_avg FROM purchases WHERE price IS NOT NULL;",
        keywords: ["avg", "over", "order", "by", "rows", "between", "preceding", "current"],
        editorDefault: "-- Shifting rolling averages\n"
    },
    {
        id: 67, course: "SQL_VII", chapter: "3. Aggregates with OVER()", title: "Window Aggregates vs GROUP BY", level: "L3: Aggregates with OVER()", category: "SQL VII",
        slides: [
            {
                title: "Row Details with Global Baselines",
                description: "Want to display group totals alongside raw, un-collapsed details? Use a window aggregate without ORDER BY! Think of this like **printing the entire class average grade directly on every student's individual scorecard** for comparison!",
                code: `<span class="keyword">SELECT</span> name, category, price,\n       <span class="keyword">SUM</span>(price) <span class="keyword">OVER</span>(<span class="keyword">PARTITION BY</span> category) <span class="keyword">AS</span> category_total_spend\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "A window aggregate without ORDER BY totals the entire group partition.",
                    "Rows remain un-collapsed, showing detailed columns and baseline totals side-by-side.",
                    "💡 <strong>Interview Special</strong>: Classic pattern to find 'percentage contribution of each line item to the department total' without complex joins!"
                ]
            }
        ],
        instructions: "Let's perform a department contribution review. Select `name`, `category`, `price`, and the total spend of their category `category_total_spend` using `SUM(price) OVER(PARTITION BY category)`. Exclude null prices.",
        goals: ["Select name, category, price.", "Use SUM(price) OVER(PARTITION BY category).", "Aliased as category_total_spend."],
        hints: "Write: `SELECT name, category, price, SUM(price) OVER(PARTITION BY category) AS category_total_spend FROM purchases WHERE price IS NOT NULL;`",
        expectedQuery: "SELECT name, category, price, SUM(price) OVER(PARTITION BY category) AS category_total_spend FROM purchases WHERE price IS NOT NULL;",
        keywords: ["sum", "over", "partition", "by", "category"],
        editorDefault: "-- Compare row details with partition sums\n"
    },
    {
        id: 68, course: "SQL_V", chapter: "2. Advanced Table Joins", title: "Anti-joins (Finding Unmatched Records)", level: "L2: Advanced Table Joins", category: "SQL V",
        slides: [
            {
                title: "Finding Rows with No Match",
                description: "What if you want to find records in one table that have **no matching rows** in another? Use an **anti-join**! Think of this like **checking your guest list at a party** to find which invited friends have *not* checked in at the front door!",
                code: `<span class="keyword">SELECT</span> pl.name\n<span class="keyword">FROM</span> players <span class="keyword">AS</span> pl\n<span class="keyword">LEFT JOIN</span> teams <span class="keyword">AS</span> t <span class="keyword">ON</span> pl.team_id = t.id\n<span class="keyword">WHERE</span> t.id <span class="keyword">IS NULL</span>;`,
                bullets: [
                    "A LEFT JOIN retains all rows from the left-hand table.",
                    "If no match exists on the right, the right-hand columns are padded with NULL.",
                    "Filtering for WHERE right_column IS NULL filters for *unmatched* rows exclusively!",
                    "💡 <strong>Interview Edge</strong>: Anti-joins are extremely common in reporting: finding customers who never purchased, or products with no sales cataloged."
                ]
            }
        ],
        instructions: "Let's find players who currently do not belong to any team. Perform a `LEFT JOIN` between `players` (aliased as `pl`) and `teams` (aliased as `t`) ON `team_id = t.id`, and filter for players with no matching team (`t.id IS NULL`). Retrieve the player's name (`pl.name`).",
        goals: ["Perform a LEFT JOIN.", "Wipe out rows with matches by checking t.id IS NULL.", "Select player's name."],
        hints: "Write: `SELECT pl.name FROM players AS pl LEFT JOIN teams AS t ON pl.team_id = t.id WHERE t.id IS NULL;`",
        expectedQuery: "SELECT pl.name FROM players AS pl LEFT JOIN teams AS t ON pl.team_id = t.id WHERE t.id IS NULL;",
        keywords: ["left", "join", "on", "where", "is", "null"],
        editorDefault: "-- Locate players with no team\n"
    },
    {
        id: 69, course: "SQL_VIII", chapter: "1. Advanced Filtering Techniques", title: "List Matching with IN", level: "L1: Advanced Filtering", category: "SQL VIII",
        slides: [
            {
                title: "Simplifying OR List Scans",
                description: "What if you want to match a column against a set of values without writing multiple OR statements? Use `IN`! Think of `IN` like a **VIP gatekeeper checking if your ticket color is in a list of allowed entry colors** (Red, Blue, or Green)!",
                code: `<span class="keyword">SELECT</span> name, price, category\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> category <span class="keyword">IN</span> (<span class="string">'Food'</span>, <span class="string">'Electronics'</span>);`,
                bullets: [
                    "IN takes a list of comma-separated literal values inside parentheses.",
                    "Behaves exactly like category = 'Food' OR category = 'Electronics'.",
                    "💡 <strong>Interview Edge</strong>: Highly vital when matching records against dynamically generated subquery sets (`WHERE id IN (SELECT...)`)."
                ]
            }
        ],
        instructions: "Filter our catalogs to find purchases in either Food or Electronics. Retrieve `name`, `price`, and `category` from `purchases` where the `category` is in the list: `'Food'` and `'Electronics'`.",
        goals: ["Select name, price, and category.", "Use the IN operator.", "Match Food and Electronics."],
        hints: "Write: `SELECT name, price, category FROM purchases WHERE category IN ('Food', 'Electronics');`",
        expectedQuery: "SELECT name, price, category FROM purchases WHERE category IN ('Food', 'Electronics');",
        keywords: ["in", "where", "purchases"],
        editorDefault: "-- Match against a list with IN\n"
    },
    {
        id: 70, course: "SQL_VIII", chapter: "1. Advanced Filtering Techniques", title: "Range Filtering with BETWEEN", level: "L1: Advanced Filtering", category: "SQL VIII",
        slides: [
            {
                title: "Filtering Inclusive Boundaries",
                description: "What if you want to filter a column within a contiguous range? Use `BETWEEN ... AND ...`! Think of this like **scanning a file folder drawer and pulling out all folders whose labeled prices fall between $1,000 and $5,000**!",
                code: `<span class="keyword">SELECT</span> name, price\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> price <span class="keyword">BETWEEN</span> 1000 <span class="keyword">AND</span> 5000;`,
                bullets: [
                    "BETWEEN defines a lower and upper range boundary.",
                    "⚠️ <strong>CRITICAL WARNING</strong>: BETWEEN is **fully inclusive** of the boundary values! 1000 and 5000 will be matched.",
                    "Behaves exactly like price >= 1000 AND price <= 5000."
                ]
            }
        ],
        instructions: "Let's filter our purchases by price. Retrieve the `name` and `price` of purchases where the `price` is between `1000` and `5000` inclusive.",
        goals: ["Select name and price.", "Use the BETWEEN operator.", "Set inclusive bounds 1000 and 5000."],
        hints: "Write: `SELECT name, price FROM purchases WHERE price BETWEEN 1000 AND 5000;`",
        expectedQuery: "SELECT name, price FROM purchases WHERE price BETWEEN 1000 AND 5000;",
        keywords: ["between", "and", "where", "purchases"],
        editorDefault: "-- Range filtering with BETWEEN\n"
    },
    {
        id: 71, course: "SQL_VIII", chapter: "1. Advanced Filtering Techniques", title: "Existence Checking with EXISTS", level: "L1: Advanced Filtering", category: "SQL VIII",
        slides: [
            {
                title: "Checking for Row Existence",
                description: "What if you want to see if related rows exist in another table, without pulling in their actual columns? Use `EXISTS`! Think of `EXISTS` like **checking if a specific drawer has *any* files inside it** before you write a summary report!",
                code: `<span class="keyword">SELECT</span> emp.name, emp.role\n<span class="keyword">FROM</span> employees <span class="keyword">AS</span> emp\n<span class="keyword">WHERE</span> <span class="keyword">EXISTS</span> (\n    <span class="keyword">SELECT</span> 1\n    <span class="keyword">FROM</span> employees <span class="keyword">AS</span> sub\n    <span class="keyword">WHERE</span> sub.manager_id = emp.id\n);`,
                bullets: [
                    "EXISTS checks if the subquery returns at least one row.",
                    "The subquery inside usually correlates back to the outer table's columns.",
                    "💡 <strong>Interview Edge</strong>: EXISTS is highly performant. The database engine stops searching the subquery immediately upon finding the first match!"
                ]
            }
        ],
        instructions: "Let's find all employee names and roles who act as managers. Retrieve the `name` and `role` of employees (aliased as `emp`) where there `EXISTS` at least one record in `employees` (aliased as `sub`) whose `manager_id` matches the manager's `emp.id`.",
        goals: ["Use the EXISTS operator.", "Correlate sub.manager_id = emp.id inside the subquery.", "Retrieve outer name and role."],
        hints: "Write: `SELECT emp.name, emp.role FROM employees AS emp WHERE EXISTS (SELECT 1 FROM employees AS sub WHERE sub.manager_id = emp.id);`",
        expectedQuery: "SELECT emp.name, emp.role FROM employees AS emp WHERE EXISTS (SELECT 1 FROM employees AS sub WHERE sub.manager_id = emp.id);",
        keywords: ["exists", "where", "select", "from", "manager_id"],
        editorDefault: "-- Find managers with EXISTS\n"
    },
    {
        id: 72, course: "SQL_VIII", chapter: "1. Advanced Filtering Techniques", title: "Null Handling (COALESCE & NULLIF)", level: "L1: Advanced Filtering", category: "SQL VIII",
        slides: [
            {
                title: "Handling Messy NULL Values",
                description: "What if your tables have missing values (NULL), and you want to display a helpful placeholder instead? Use `COALESCE`! Think of `COALESCE` like **a backup umbrella**: if your primary umbrella is missing (NULL), you immediately pull out your backup!",
                code: `<span class="keyword">SELECT</span> name, <span class="keyword">COALESCE</span>(price, 0) <span class="keyword">AS</span> price_cleaned\n<span class="keyword">FROM</span> purchases;`,
                bullets: [
                    "COALESCE(col1, col2, fallback) returns the first non-NULL value in its arguments list.",
                    "NULLIF(col1, col2) returns NULL if both arguments match, useful for hiding default placeholders.",
                    "💡 <strong>Interview Edge</strong>: Very commonly used to prevent mathematical errors in aggregate queries, like dividing by zero or summing null fields!"
                ]
            }
        ],
        instructions: "Let's clean up our catalog logs. Retrieve the purchase `name` and a cleaned column `price_cleaned` using a `COALESCE` statement. If `price` is NULL, return `0` instead.",
        goals: ["Select name.", "Use COALESCE(price, 0).", "Alias the output column as price_cleaned."],
        hints: "Write: `SELECT name, COALESCE(price, 0) AS price_cleaned FROM purchases;`",
        expectedQuery: "SELECT name, COALESCE(price, 0) AS price_cleaned FROM purchases;",
        keywords: ["coalesce", "as", "purchases"],
        editorDefault: "-- Clean up NULL prices\n"
    },
    {
        id: 73, course: "SQL_VIII", chapter: "2. Set Operations", title: "UNION & UNION ALL", level: "L2: Set Operations", category: "SQL VIII",
        slides: [
            {
                title: "Stacking Datasets Vertically",
                description: "What if you want to combine results from two separate SELECT queries into a single list? Use `UNION`! Think of set operations like **stacking two piles of catalog sheets vertically** on top of each other!",
                code: `<span class="keyword">SELECT</span> name, <span class="string">'Purchase'</span> <span class="keyword">AS</span> type <span class="keyword">FROM</span> purchases\n<span class="keyword">UNION ALL</span>\n<span class="keyword">SELECT</span> name, <span class="string">'Employee'</span> <span class="keyword">AS</span> type <span class="keyword">FROM</span> employees;`,
                bullets: [
                    "UNION stacks result sets. The number and data types of columns must match perfectly.",
                    "UNION removes all duplicate rows from the stacked result set.",
                    "UNION ALL keeps all rows, including duplicates, which is much faster!",
                    "💡 <strong>Interview Gotcha</strong>: UNION requires an expensive sorting/unique scan. Always default to UNION ALL in technical tests unless duplicate removal is strictly required!"
                ]
            }
        ],
        instructions: "Let's compile a master lookup of catalog items and employees. Retrieve purchase `name` with a hardcoded column `'Purchase'` AS `type` from `purchases`, stacked vertically using `UNION ALL` with the employee `name` and hardcoded column `'Employee'` AS `type` from `employees`.",
        goals: ["Write two SELECT queries.", "Stack them vertically using UNION ALL.", "Select name and hardcoded type columns."],
        hints: "Write: `SELECT name, 'Purchase' AS type FROM purchases UNION ALL SELECT name, 'Employee' AS type FROM employees;`",
        expectedQuery: "SELECT name, 'Purchase' AS type FROM purchases UNION ALL SELECT name, 'Employee' AS type FROM employees;",
        keywords: ["union", "all", "select", "from", "purchases", "employees"],
        editorDefault: "-- Combine results with UNION ALL\n"
    },
    {
        id: 74, course: "SQL_VIII", chapter: "2. Set Operations", title: "Row Intersections (INTERSECT)", level: "L2: Set Operations", category: "SQL VIII",
        slides: [
            {
                title: "Finding Common Elements",
                description: "What if you want to find only the rows that exist in *both* query result sets? Use `INTERSECT`! Think of this like **comparing your guest invite list and your checked-in door list to find who is present on both sheets**!",
                code: `<span class="keyword">SELECT</span> name <span class="keyword">FROM</span> employees\n<span class="keyword">INTERSECT</span>\n<span class="keyword">SELECT</span> character_name <span class="keyword">AS</span> name <span class="keyword">FROM</span> purchases;`,
                bullets: [
                    "INTERSECT returns only the rows that are present in both inputs.",
                    "It automatically filters out duplicate values.",
                    "Column count and types must be identical across both queries."
                ]
            }
        ],
        instructions: "Let's find active purchasers in our company directory. Find names that appear in **both** the `employees` table (`name`) and as a purchaser in the `purchases` table (`character_name` AS `name`) using the `INTERSECT` operator.",
        goals: ["Select employee names.", "Select purchases character names aliased as name.", "Use the INTERSECT operator."],
        hints: "Write: `SELECT name FROM employees INTERSECT SELECT character_name AS name FROM purchases;`",
        expectedQuery: "SELECT name FROM employees INTERSECT SELECT character_name AS name FROM purchases;",
        keywords: ["intersect", "select", "from", "employees", "purchases"],
        editorDefault: "-- Intersect two datasets\n"
    },
    {
        id: 75, course: "SQL_VIII", chapter: "2. Set Operations", title: "Row Differences (EXCEPT)", level: "L2: Set Operations", category: "SQL VIII",
        slides: [
            {
                title: "Finding Row Differences",
                description: "What if you want to find rows that exist in your first query but are *not* present in the second? Use `EXCEPT`! Think of this like **subtracting matching items from your inventory checklist** to find which items have *not* been checked in!",
                code: `<span class="keyword">SELECT</span> name <span class="keyword">FROM</span> employees\n<span class="keyword">EXCEPT</span>\n<span class="keyword">SELECT</span> character_name <span class="keyword">AS</span> name <span class="keyword">FROM</span> purchases;`,
                bullets: [
                    "EXCEPT (called MINUS in some databases) subtracts B rows from A rows.",
                    "Returns unique rows that exist in the first query but not in the second.",
                    "Excellent for identifying inactive or unmatched segments."
                ]
            }
        ],
        instructions: "Let's find employees who have never made a purchase. Retrieve employee names (`name`) from `employees` that do **not** appear as a purchaser in `purchases` (`character_name` AS `name`) using the `EXCEPT` set operator.",
        goals: ["Select names from employees.", "Subtract purchases character names aliased as name.", "Use the EXCEPT operator."],
        hints: "Write: `SELECT name FROM employees EXCEPT SELECT character_name AS name FROM purchases;`",
        expectedQuery: "SELECT name FROM employees EXCEPT SELECT character_name AS name FROM purchases;",
        keywords: ["except", "select", "from", "employees", "purchases"],
        editorDefault: "-- Find differences with EXCEPT\n"
    },
    {
        id: 76, course: "SQL_IX", chapter: "1. String Cleanup Operations", title: "Case Cleanups (UPPER & LOWER)", level: "L1: Text Cleanups", category: "SQL IX",
        slides: [
            {
                title: "Standardizing Text Casing",
                description: "Real-world database strings are incredibly messy. To perform clean searches and standard reporting, standardize text case using `UPPER()` or `LOWER()`! Think of this like **printing all handwriting on a form in capital letters so it is uniform and legible**!",
                code: `<span class="keyword">SELECT</span> <span class="keyword">UPPER</span>(name) <span class="keyword">AS</span> upper_name,\n       <span class="keyword">LOWER</span>(category) <span class="keyword">AS</span> lower_category\n<span class="keyword">FROM</span> purchases;`,
                bullets: [
                    "UPPER(string) converts all characters to uppercase capitals.",
                    "LOWER(string) converts all characters to lowercase.",
                    "💡 <strong>Interview Gotcha</strong>: Database text comparisons are case-sensitive by default in many engines. Always wrap columns in LOWER() before matching if you aren't sure of case uniformity!"
                ]
            }
        ],
        instructions: "Let's standardize catalog names and categories. Retrieve the purchase name in uppercase as `upper_name` and the category in lowercase as `lower_category` from the `purchases` table.",
        goals: ["Select UPPER(name) AS upper_name.", "Select LOWER(category) AS lower_category.", "Query from the purchases table."],
        hints: "Write: `SELECT UPPER(name) AS upper_name, LOWER(category) AS lower_category FROM purchases;`",
        expectedQuery: "SELECT UPPER(name) AS upper_name, LOWER(category) AS lower_category FROM purchases;",
        keywords: ["upper", "lower", "as", "purchases"],
        editorDefault: "-- Clean text case\n"
    },
    {
        id: 77, course: "SQL_IX", chapter: "1. String Cleanup Operations", title: "CONCAT & SUBSTRING", level: "L1: Text Cleanups", category: "SQL IX",
        slides: [
            {
                title: "Joining and Slicing Text",
                description: "What if you need to merge columns or extract pieces of text? Use `CONCAT()` and `SUBSTRING()`! Think of this like **gluing two labels together** (`CONCAT`) or **using scissors to cut a strip of paper** keeping only the first few letters (`SUBSTRING`)!",
                code: `<span class="keyword">SELECT</span> <span class="keyword">CONCAT</span>(character_name, <span class="string">' - '</span>, name) <span class="keyword">AS</span> details,\n       <span class="keyword">SUBSTRING</span>(category, 1, 5) <span class="keyword">AS</span> short_cat\n<span class="keyword">FROM</span> purchases;`,
                bullets: [
                    "CONCAT(a, b, c...) merges strings sequentially.",
                    "SUBSTRING(string, start, length) slices text. Note that SQL indexing starts at **1** (not 0!).",
                    "Perfect for building readable reporting labels."
                ]
            }
        ],
        instructions: "Let's build composite report labels. Retrieve a concatenated column `details` combining `character_name`, the spacer `' - '`, and the product `name`. Also retrieve a 5-character slice of `category` starting at index 1, aliasing it as `short_cat`.",
        goals: ["Use CONCAT to merge character_name and name.", "Use SUBSTRING on category from 1 with length 5.", "Aliased as details and short_cat."],
        hints: "Write: `SELECT CONCAT(character_name, ' - ', name) AS details, SUBSTRING(category, 1, 5) AS short_cat FROM purchases;`",
        expectedQuery: "SELECT CONCAT(character_name, ' - ', name) AS details, SUBSTRING(category, 1, 5) AS short_cat FROM purchases;",
        keywords: ["concat", "substring", "as", "purchases"],
        editorDefault: "-- Concat and slice catalog strings\n"
    },
    {
        id: 78, course: "SQL_IX", chapter: "1. String Cleanup Operations", title: "Text Length & Trimming", level: "L1: Text Cleanups", category: "SQL IX",
        slides: [
            {
                title: "Trimming White Spaces",
                description: "Messy text records often have leading/trailing whitespace which breaks search filters. Trim them using `TRIM()` and count characters using `LENGTH()`! Think of this like **counting words and using scissors to clip off empty borders around paper labels**!",
                code: `<span class="keyword">SELECT</span> <span class="keyword">TRIM</span>(name) <span class="keyword">AS</span> trimmed_name,\n       <span class="keyword">LENGTH</span>(name) <span class="keyword">AS</span> name_len\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> name <span class="keyword">IS NOT NULL</span>;`,
                bullets: [
                    "TRIM(string) strips all leading and trailing empty spaces.",
                    "LENGTH(string) returns the character count (including spaces!).",
                    "💡 <strong>Interview Gotcha</strong>: If you search for 'Coffee' but a row contains 'Coffee ' (with a trailing space), a direct match fails. Always apply TRIM() to clean data!"
                ]
            }
        ],
        instructions: "Clean up purchase names by stripping accidental spaces. Select the trimmed name `trimmed_name` using `TRIM(name)` and the name's character length `name_len` using `LENGTH(name)` from `purchases` where `name` is not null.",
        goals: ["Use TRIM to clean name.", "Use LENGTH to find name character length.", "Filter WHERE name IS NOT NULL."],
        hints: "Write: `SELECT TRIM(name) AS trimmed_name, LENGTH(name) AS name_len FROM purchases WHERE name IS NOT NULL;`",
        expectedQuery: "SELECT TRIM(name) AS trimmed_name, LENGTH(name) AS name_len FROM purchases WHERE name IS NOT NULL;",
        keywords: ["trim", "length", "where", "purchases"],
        editorDefault: "-- Trim whitespace and measure length\n"
    },
    {
        id: 79, course: "SQL_IX", chapter: "2. Date & Timestamp Analytics", title: "Extracting Date Parts (EXTRACT)", level: "L2: Date & Timestamps", category: "SQL IX",
        slides: [
            {
                title: "Extracting Calendar Units",
                description: "Dates contain rich information, but what if you only want to filter by month or compare years? Use `EXTRACT()`! Think of `EXTRACT()` like **inspecting a letter's postmark stamp and only reading the year or month stamp**!",
                code: `<span class="keyword">SELECT</span> name, purchased_at,\n       <span class="keyword">EXTRACT</span>(<span class="keyword">YEAR FROM</span> purchased_at) <span class="keyword">AS</span> purchase_year,\n       <span class="keyword">EXTRACT</span>(<span class="keyword">MONTH FROM</span> purchased_at) <span class="keyword">AS</span> purchase_month\n<span class="keyword">FROM</span> purchases;`,
                bullets: [
                    "EXTRACT(part FROM column) extracts date parts like YEAR, MONTH, DAY, or HOUR.",
                    "Turns complex date strings into simple integer numbers for easy calculations.",
                    "Ideal for monthly billing and annual sales reports."
                ]
            }
        ],
        instructions: "Let's perform a seasonal purchase audit. Retrieve the purchase `name`, `purchased_at` date, and extract the year as `purchase_year` and month as `purchase_month` from the `purchased_at` column.",
        goals: ["Select name and purchased_at.", "EXTRACT(YEAR FROM purchased_at) AS purchase_year.", "EXTRACT(MONTH FROM purchased_at) AS purchase_month."],
        hints: "Write: `SELECT name, purchased_at, EXTRACT(YEAR FROM purchased_at) AS purchase_year, EXTRACT(MONTH FROM purchased_at) AS purchase_month FROM purchases;`",
        expectedQuery: "SELECT name, purchased_at, EXTRACT(YEAR FROM purchased_at) AS purchase_year, EXTRACT(MONTH FROM purchased_at) AS purchase_month FROM purchases;",
        keywords: ["extract", "year", "month", "from", "purchases"],
        editorDefault: "-- Extract calendar parts\n"
    },
    {
        id: 80, course: "SQL_IX", chapter: "2. Date & Timestamp Analytics", title: "Truncating Dates (DATE_TRUNC)", level: "L2: Date & Timestamps", category: "SQL IX",
        slides: [
            {
                title: "Rounding Dates Down",
                description: "What if you want to group weekly or monthly sales into unified calendar boundaries? Use `DATE_TRUNC`! Think of this like **grouping all calendar events in May to the date of May 1st** so you can run aggregates easily!",
                code: `<span class="keyword">SELECT</span> name, purchased_at,\n       <span class="keyword">DATE_TRUNC</span>(<span class="string">'month'</span>, purchased_at) <span class="keyword">AS</span> purchase_month\n<span class="keyword">FROM</span> purchases;`,
                bullets: [
                    "DATE_TRUNC(unit, date) rounds dates down to the nearest starting boundary ('year', 'month', 'day').",
                    "A date like '2025-05-15' truncated to 'month' becomes '2025-05-01'.",
                    "💡 <strong>Interview Special</strong>: This is the most crucial function for cohort analytics and grouping sales by month in enterprise dashboard tables!"
                ]
            }
        ],
        instructions: "Let's group purchases into monthly boundaries. Retrieve `name`, `purchased_at`, and truncate the purchase date to its monthly boundary as `purchase_month` using `DATE_TRUNC('month', purchased_at)` from `purchases`.",
        goals: ["Select name and purchased_at.", "Use DATE_TRUNC('month', purchased_at).", "Alias the output column as purchase_month."],
        hints: "Write: `SELECT name, purchased_at, DATE_TRUNC('month', purchased_at) AS purchase_month FROM purchases;`",
        expectedQuery: "SELECT name, purchased_at, DATE_TRUNC('month', purchased_at) AS purchase_month FROM purchases;",
        keywords: ["date_trunc", "as", "purchases"],
        editorDefault: "-- Truncate dates to month boundaries\n"
    },
    {
        id: 81, course: "SQL_IX", chapter: "2. Date & Timestamp Analytics", title: "Date Math & Arithmetic", level: "L2: Date & Timestamps", category: "SQL IX",
        slides: [
            {
                title: "Chronological Filters and Math",
                description: "Real-world data relies on calculations across time boundaries, like finding transactions made within a certain shipping cutoff. Perform chronological range filters and date math to calculate active boundaries!",
                code: `<span class="keyword">SELECT</span> name, purchased_at\n<span class="keyword">FROM</span> purchases\n<span class="keyword">WHERE</span> purchased_at >= <span class="string">'2025-05-10'</span>;`,
                bullets: [
                    "Date strings in standard ISO format ('YYYY-MM-DD') can be compared directly.",
                    "Filter queries using chronological boundary strings.",
                    "Allows you to isolate transactions to specific cutoff ranges."
                ]
            }
        ],
        instructions: "Find recent logs. Select the `name` and `purchased_at` from `purchases` where the `purchased_at` date is on or after `'2025-05-10'`.",
        goals: ["Select name and purchased_at.", "Filter purchased_at >= '2025-05-10'."],
        hints: "Write: `SELECT name, purchased_at FROM purchases WHERE purchased_at >= '2025-05-10';`",
        expectedQuery: "SELECT name, purchased_at FROM purchases WHERE purchased_at >= '2025-05-10';",
        keywords: ["where", "purchases", "purchased_at"],
        editorDefault: "-- Chronological filters\n"
    },
    {
        id: 82, course: "SQL_IX", chapter: "3. Advanced Joins Expansion", title: "CROSS JOINs (Cartesian Products)", level: "L3: Advanced Joins Expansion", category: "SQL IX",
        slides: [
            {
                title: "Generating All Combinations",
                description: "What if you need to calculate every possible combination between two tables? Use a **CROSS JOIN**! Think of a CROSS JOIN like **matching every single shirt in your closet with every single pair of pants to find every possible outfit combination**!",
                code: `<span class="keyword">SELECT</span> items.name <span class="keyword">AS</span> item_name, users.name <span class="keyword">AS</span> user_name\n<span class="keyword">FROM</span> items\n<span class="keyword">CROSS JOIN</span> users;`,
                bullets: [
                    "CROSS JOIN pairs every row of table A with every row of table B.",
                    "If A has 6 rows and B has 7 rows, CROSS JOIN returns exactly **42 rows** (Cartesian Product)!",
                    "💡 <strong>Interview Edge</strong>: Very commonly used to construct empty baseline calendar tables or combination reporting shells in data warehouses."
                ]
            }
        ],
        instructions: "Let's run a combination inventory test. Perform a `CROSS JOIN` between `items` and `users` to retrieve every item-user pairing. Select the item name (`items.name` AS `item_name`) and the user's name (`users.name` AS `user_name`).",
        goals: ["Use the CROSS JOIN syntax.", "Pair items and users completely.", "Retrieve item_name and user_name columns."],
        hints: "Write: `SELECT items.name AS item_name, users.name AS user_name FROM items CROSS JOIN users;`",
        expectedQuery: "SELECT items.name AS item_name, users.name AS user_name FROM items CROSS JOIN users;",
        keywords: ["cross", "join", "items", "users"],
        editorDefault: "-- Cartesian product combination query\n"
    }
];

// 3. Application Routing and Editor States
let currentLessonIndex = 0;
let currentSlideIndex = 0;
let activePracticeLessonIndex = 0;
let unlockAllLessons = false;
let customTablesSchema = [];
let lastSandboxQueryResult = [];
let codeEditor = null;
let userProgress = {}; // key: lessonId, value: completed (boolean)
let activeSandboxMode = false;
let userGamification = {
    xp: 0,
    streak: 1,
    lastActiveDate: "",
    runsCount: 0,
    semicolonSaves: 0,
    strictCorrect: 0,
    completedLessonIds: []
};

// 4. Initialize Database Engine
let db = null;

async function initDatabase() {
    if (!db) {
        try {
            const { PGlite } = await import('https://cdn.jsdelivr.net/npm/@electric-sql/pglite/dist/index.js');
            db = new PGlite();
        } catch(e) {
            console.error("Failed to load PGlite engine from CDN:", e);
            showToast("Error loading database engine. Check your internet connection.", "error");
            return;
        }
    }
    
    // Seed/reset database schemas
    await seedDatabase();
}

async function seedDatabase() {
    try {
        // Drop existing tables with CASCADE (PostgreSQL standard way to reset schemas safely)
        await db.query('DROP TABLE IF EXISTS purchases CASCADE;');
        await db.query('DROP TABLE IF EXISTS players CASCADE;');
        await db.query('DROP TABLE IF EXISTS countries CASCADE;');
        await db.query('DROP TABLE IF EXISTS teams CASCADE;');
        await db.query('DROP TABLE IF EXISTS users CASCADE;');
        await db.query('DROP TABLE IF EXISTS items CASCADE;');
        await db.query('DROP TABLE IF EXISTS sales_records CASCADE;');
        await db.query('DROP TABLE IF EXISTS employees CASCADE;');

        // Create tables with standard PostgreSQL types (DATE for calendar events, TEXT/VARCHAR for strings)
        await db.query('CREATE TABLE purchases (id INT PRIMARY KEY, name TEXT, price INT, category TEXT, purchased_at DATE, character_name TEXT);');
        await db.query('CREATE TABLE countries (id INT PRIMARY KEY, name TEXT);');
        await db.query('CREATE TABLE teams (id INT PRIMARY KEY, name TEXT);');
        await db.query('CREATE TABLE players (id INT PRIMARY KEY, name TEXT, height INT, weight INT, country_id INT, team_id INT);');
        
        // Dojo fashion databases
        await db.query('CREATE TABLE users (id INT PRIMARY KEY, name TEXT, email TEXT, age INT, gender TEXT, country TEXT, joined_date DATE);');
        await db.query('CREATE TABLE items (id INT PRIMARY KEY, name TEXT, price INT, gender TEXT);');
        await db.query('CREATE TABLE sales_records (id INT PRIMARY KEY, item_id INT, purchased_at DATE);');
        await db.query('CREATE TABLE employees (id INT PRIMARY KEY, name TEXT, role TEXT, manager_id INT);');

        // Insert seed data using numbered parameters ($1, $2...) instead of ?
        for (const p of SEED_DATA.purchases) {
            await db.query('INSERT INTO purchases VALUES ($1, $2, $3, $4, $5, $6);', [p.id, p.name, p.price, p.category, p.purchased_at, p.character_name]);
        }
        for (const c of SEED_DATA.countries) {
            await db.query('INSERT INTO countries VALUES ($1, $2);', [c.id, c.name]);
        }
        for (const t of SEED_DATA.teams) {
            await db.query('INSERT INTO teams VALUES ($1, $2);', [t.id, t.name]);
        }
        for (const pl of SEED_DATA.players) {
            await db.query('INSERT INTO players VALUES ($1, $2, $3, $4, $5, $6);', [pl.id, pl.name, pl.height, pl.weight, pl.country_id, pl.team_id]);
        }
        for (const u of SEED_DATA.users) {
            await db.query('INSERT INTO users VALUES ($1, $2, $3, $4, $5, $6, $7);', [u.id, u.name, u.email, u.age, u.gender, u.country, u.joined_date]);
        }
        for (const it of SEED_DATA.items) {
            await db.query('INSERT INTO items VALUES ($1, $2, $3, $4);', [it.id, it.name, it.price, it.gender]);
        }
        for (const s of SEED_DATA.sales_records) {
            await db.query('INSERT INTO sales_records VALUES ($1, $2, $3);', [s.id, s.item_id, s.purchased_at]);
        }
        for (const emp of SEED_DATA.employees) {
            await db.query('INSERT INTO employees VALUES ($1, $2, $3, $4);', [emp.id, emp.name, emp.role, emp.manager_id]);
        }
    } catch(err) {
        console.error("Database seeding failed:", err);
    }
}

function normalizeRow(row) {
    if (!row) return row;
    const normalized = {};
    for (let key in row) {
        let val = row[key];
        if (val instanceof Date) {
            const y = val.getFullYear();
            const m = String(val.getMonth() + 1).padStart(2, '0');
            const d = String(val.getDate()).padStart(2, '0');
            normalized[key] = `${y}-${m}-${d}`;
        } else if (typeof val === 'bigint') {
            normalized[key] = Number(val);
        } else {
            normalized[key] = val;
        }
    }
    return normalized;
}

// Helper wrapper to return plain rows array matching AlaSQL's return format
async function dbQuery(sql, params = []) {
    if (!db) {
        await initDatabase();
    }
    const res = await db.query(sql, params);
    const rows = res.rows || [];
    return rows.map(normalizeRow);
}

// 5. Load Progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('sqlquest_progress');
    if (saved) {
        try {
            userProgress = JSON.parse(saved) || {};
        } catch(e) {
            userProgress = {};
        }
    } else {
        userProgress = {};
    }

    // Load activePracticeLessonIndex
    const savedActiveIndex = localStorage.getItem('sqlquest_active_practice_index');
    if (savedActiveIndex !== null) {
        activePracticeLessonIndex = parseInt(savedActiveIndex, 10);
    } else {
        // Fallback to furthest unlocked lesson index
        activePracticeLessonIndex = 0;
        for (let i = 0; i < CURRICULUM.length; i++) {
            const p = userProgress[CURRICULUM[i].id];
            const isCompleted = p === true || (p && p.completed === true);
            if (!isCompleted) {
                activePracticeLessonIndex = i;
                break;
            }
        }
    }

    // Load unlockAllLessons
    const savedUnlockAll = localStorage.getItem('sqlquest_unlock_all');
    unlockAllLessons = (savedUnlockAll === 'true');

    updateDashboardProgress();
}

// 6. Save Progress to localStorage
function saveProgress(lessonId, completed, query = "") {
    let wasCompleted = false;
    const oldVal = userProgress[lessonId];
    if (oldVal === true || (oldVal && oldVal.completed === true)) {
        wasCompleted = true;
    }
    
    if (completed) {
        userProgress[lessonId] = { completed: true, query: query };
        if (!wasCompleted) {
            // Reward 100 XP for first completion!
            awardXp(100, "Challenge Completed! 🎉");
            // Check milestones for achievements
            checkMilestonesOnCompletion(lessonId);
        }
    } else {
        userProgress[lessonId] = false;
    }
    localStorage.setItem('sqlquest_progress', JSON.stringify(userProgress));
    updateDashboardProgress();
}

// 7. Calculate and Draw Progress rings (conic gradients)
function updateDashboardProgress() {
    const courses = ["SQL_I", "SQL_II", "SQL_III", "Dojo_SQL_I", "SQL_IV", "SQL_V", "SQL_VI", "SQL_VII", "SQL_VIII", "SQL_IX"];
    
    courses.forEach(c => {
        const courseLessons = CURRICULUM.filter(l => l.course === c);
        const total = courseLessons.length;
        const completedCount = courseLessons.filter(l => {
            const p = userProgress[l.id];
            return p === true || (p && p.completed === true);
        }).length;
        const percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;
        
        // Render text
        document.getElementById(`progText_${c}`).innerText = `${percent}%`;
        
        // Render Ring (Conic gradient style)
        const ring = document.getElementById(`progRing_${c}`);
        if (ring) {
            ring.style.background = `conic-gradient(var(--accent-blue) ${percent}%, var(--bg-tertiary) 0%)`;
        }
        
        // Render Primary Button text
        const resumeBtn = document.getElementById(`resumeBtn_${c}`);
        if (resumeBtn) {
            if (completedCount === total) {
                resumeBtn.innerText = "Review Lesson";
            } else if (completedCount > 0) {
                resumeBtn.innerText = "Resume Lesson";
            } else {
                resumeBtn.innerText = "Start Lesson";
            }
        }
    });
}

// 8. Populate Chapter Accordion Dynamically
function renderChaptersAccordion(courseKey, drawerId) {
    const drawer = document.getElementById(drawerId);
    drawer.innerHTML = '';
    
    const courseLessons = CURRICULUM.filter(l => l.course === courseKey);
    
    // Group lessons by chapter string
    const chaptersMap = {};
    courseLessons.forEach(l => {
        if (!chaptersMap[l.chapter]) chaptersMap[l.chapter] = [];
        chaptersMap[l.chapter].push(l);
    });
    
    Object.keys(chaptersMap).forEach(chapName => {
        const chapSection = document.createElement('div');
        chapSection.className = 'chapter-section';
        
        const title = document.createElement('h4');
        title.className = 'chapter-title';
        title.innerText = chapName;
        chapSection.appendChild(title);
        
        const list = document.createElement('div');
        list.className = 'exercise-row-list';
        
        chaptersMap[chapName].forEach(lesson => {
            const isCompleted = userProgress[lesson.id] === true || (userProgress[lesson.id] && userProgress[lesson.id].completed === true);
            const targetIndex = CURRICULUM.findIndex(curr => curr.id === lesson.id);
            const unlocked = isLessonUnlocked(targetIndex);
            
            const row = document.createElement('div');
            row.className = `exercise-row ${unlocked ? '' : 'locked'}`;
            if (unlocked) {
                row.onclick = () => {
                    startExercise(lesson.id);
                };
            } else {
                row.onclick = () => {
                    showAlertModal("Challenge Locked", "This challenge is locked! Please complete the current and all intermediate challenges first.", "warning");
                };
            }
            
            const name = document.createElement('span');
            name.className = 'exercise-name';
            name.innerText = `${lesson.title}`;
            
            const status = document.createElement('span');
            status.className = `exercise-status ${isCompleted ? 'completed' : ''}`;
            status.innerHTML = isCompleted ? '<i class="fas fa-check-circle"></i>' : (unlocked ? '<i class="far fa-circle"></i>' : '<i class="fas fa-lock" style="color:#bdc3c7;"></i>');
            
            row.appendChild(name);
            row.appendChild(status);
            list.appendChild(row);
        });
        
        chapSection.appendChild(list);
        drawer.appendChild(chapSection);
    });
}

function toggleChaptersDrawer(drawerId, btnId) {
    const drawers = ["chapters_SQL_I", "chapters_SQL_II", "chapters_SQL_III", "chapters_Dojo_SQL_I", "chapters_SQL_IV", "chapters_SQL_V", "chapters_SQL_VI", "chapters_SQL_VII", "chapters_SQL_VIII", "chapters_SQL_IX"];
    const drawer = document.getElementById(drawerId);
    
    const isOpen = drawer.classList.contains('show');
    
    // Close all other drawers
    drawers.forEach(d => {
        document.getElementById(d).classList.remove('show');
        const b = d.replace('chapters_', 'detailsBtn_');
        document.getElementById(b).innerHTML = 'Lesson Details <i class="fas fa-chevron-down"></i>';
    });
    
    if (!isOpen) {
        drawer.classList.add('show');
        document.getElementById(btnId).innerHTML = 'Hide Details <i class="fas fa-chevron-up"></i>';
    }
}

// 9. Enter workspace flow for specific exercise
function startExercise(lessonId) {
    const index = CURRICULUM.findIndex(l => l.id === lessonId);
    if (index === -1) return;
    
    // Lock Gating Guard
    if (!isLessonUnlocked(index)) {
        showAlertModal("Challenge Locked", "This challenge is locked! Please complete the current and all intermediate challenges first.", "warning");
        return;
    }
    
    activeSandboxMode = false;
    currentLessonIndex = index;
    currentSlideIndex = 0;
    activePracticeLessonIndex = index;
    localStorage.setItem('sqlquest_active_practice_index', activePracticeLessonIndex);
    
    // Toggle view layout
    document.getElementById('dashboardView').style.display = 'none';
    document.getElementById('workspaceView').style.display = 'flex';
    document.getElementById('backDashboardBtn').style.display = 'block';
    document.getElementById('toggleViewBtn').style.display = 'block';
    
    showSlideDeck();
}

// 10. Start a Course
function startCourse(courseKey) {
    const courseLessons = CURRICULUM.filter(l => l.course === courseKey);
    const uncompleted = courseLessons.find(l => {
        const p = userProgress[l.id];
        return !(p === true || (p && p.completed === true));
    });
    
    if (uncompleted) {
        startExercise(uncompleted.id);
    } else {
        startExercise(courseLessons[0].id);
    }
}

// 11. Return to Main Dashboard View
function showDashboard() {
    window.scrollTo(0, 0);
    document.getElementById('dashboardView').style.display = 'grid';
    document.getElementById('workspaceView').style.display = 'none';
    document.getElementById('backDashboardBtn').style.display = 'none';
    document.getElementById('toggleViewBtn').style.display = 'none';
    
    // Hide master footer on dashboard
    const footer = document.getElementById('masterBottomFooter');
    if (footer) footer.style.display = 'none';
    
    loadProgress();
}

// 12. Slide Rendering Functions
function showSlideDeck() {
    window.scrollTo(0, 0);
    document.getElementById('slidesView').style.display = 'flex';
    document.getElementById('practiceView').style.display = 'none';
    document.getElementById('toggleViewBtn').innerHTML = '<i class="fas fa-keyboard"></i> Practice Mode';
    
    // Hide master footer in slide deck
    const footer = document.getElementById('masterBottomFooter');
    if (footer) footer.style.display = 'none';
    
    renderSlide();
}

function renderSlideVisualizer(lesson, slideIndex) {
    const container = document.getElementById('slideVisualizerContainer');
    if (!container) return;
    
    container.innerHTML = '';
    container.style.display = 'none';
    
    const id = lesson.id;
    const course = lesson.course;
    let html = '';
    
    if (course === "SQL_I") {
        if (id === 1) {
            container.style.display = 'flex';
            if (slideIndex === 0) {
                html = `
                    <div class="slide-vis-title"><i class="fas fa-database"></i> Database Table Structure</div>
                    <table class="slide-vis-table">
                        <thead>
                            <tr>
                                <th>id <span style="font-size:0.6rem; color:#e67e22; font-weight:normal;">(col)</span></th>
                                <th>name <span style="font-size:0.6rem; color:#e67e22; font-weight:normal;">(col)</span></th>
                                <th>price <span style="font-size:0.6rem; color:#e67e22; font-weight:normal;">(col)</span></th>
                                <th>category <span style="font-size:0.6rem; color:#e67e22; font-weight:normal;">(col)</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>T-shirt</td>
                                <td>1000</td>
                                <td>Clothing</td>
                            </tr>
                            <tr style="background:rgba(0,184,148,0.05); font-weight:bold;">
                                <td>2 <span style="font-size:0.55rem; color:#00b894;">← Row (item)</span></td>
                                <td>Coffee</td>
                                <td>300</td>
                                <td>Food</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>Burger</td>
                                <td>500</td>
                                <td>Food</td>
                            </tr>
                        </tbody>
                    </table>
                    <div style="font-size:0.68rem; color:#7f8c8d; text-align:center; margin-top:0.3rem;">
                        <span style="border-bottom: 2px solid #e67e22; padding-bottom: 2px; font-weight: 700;">Columns (vertical)</span> define parameters. 
                        <span style="border-bottom: 2px solid #00b894; padding-bottom: 2px; font-weight: 700;">Rows (horizontal)</span> define data records.
                    </div>
                `;
            } else {
                html = `
                    <div class="slide-vis-title"><i class="fas fa-search"></i> SELECT * (All Columns)</div>
                    <div style="display:flex; flex-direction:column; width:100%; gap:0.4rem;">
                        <table class="slide-vis-table" style="border:2px solid #00b894;">
                            <thead>
                                <tr style="background:#eaf6f7;">
                                    <th class="selected-col">id</th>
                                    <th class="selected-col">name</th>
                                    <th class="selected-col">price</th>
                                    <th class="selected-col">category</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="selected-col">1</td>
                                    <td class="selected-col">T-shirt</td>
                                    <td class="selected-col">1000</td>
                                    <td class="selected-col">Clothing</td>
                                </tr>
                                <tr>
                                    <td class="selected-col">2</td>
                                    <td class="selected-col">Coffee</td>
                                    <td class="selected-col">300</td>
                                    <td class="selected-col">Food</td>
                                </tr>
                            </tbody>
                        </table>
                        <div style="font-size:0.68rem; color:#00b894; text-align:center; font-weight:bold;">
                            <i class="fas fa-arrow-down"></i> Asterisk (*) fetches EVERY column and EVERY row!
                        </div>
                    </div>
                `;
            }
        }
        else if (id === 2 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-columns"></i> SELECTing Name Column</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th class="dimmed">id</th>
                            <th class="selected-col" style="background:#eaf6f7; color:#00b894; border: 2px solid #00b894;">name</th>
                            <th class="dimmed">price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="dimmed">1</td>
                            <td class="selected-col" style="font-weight:700; color:#00a884;">T-shirt</td>
                            <td class="dimmed">1000</td>
                        </tr>
                        <tr>
                            <td class="dimmed">2</td>
                            <td class="selected-col" style="font-weight:700; color:#00a884;">Coffee</td>
                            <td class="dimmed">300</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 3 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-th-list"></i> SELECTing Name & Price Columns</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th class="dimmed">id</th>
                            <th class="selected-col" style="background:#eaf6f7; color:#00b894; border:1px solid #00b894;">name</th>
                            <th class="selected-col" style="background:#eaf6f7; color:#00b894; border:1px solid #00b894;">price</th>
                            <th class="dimmed">category</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="dimmed">1</td>
                            <td class="selected-col">T-shirt</td>
                            <td class="selected-col">1000</td>
                            <td class="dimmed">Clothing</td>
                        </tr>
                        <tr>
                            <td class="dimmed">2</td>
                            <td class="selected-col">Coffee</td>
                            <td class="selected-col">300</td>
                            <td class="dimmed">Food</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 4 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-filter"></i> WHERE character_name = 'Ken the Ninja'</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>character_name</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="highlighted">
                            <td>T-shirt</td>
                            <td style="color:#2ecc71; font-weight:bold;"><i class="fas fa-check-circle"></i> Ken the Ninja</td>
                        </tr>
                        <tr class="dimmed" style="text-decoration: line-through;">
                            <td>Jeans</td>
                            <td style="color:#e74c3c;"><i class="fas fa-times-circle"></i> Sato</td>
                        </tr>
                        <tr class="highlighted">
                            <td>Coffee</td>
                            <td style="color:#2ecc71; font-weight:bold;"><i class="fas fa-check-circle"></i> Ken the Ninja</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 5 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-utensils"></i> WHERE category = 'Food'</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>category</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="dimmed" style="text-decoration: line-through;">
                            <td>T-shirt</td>
                            <td style="color:#e74c3c;"><i class="fas fa-times-circle"></i> Clothing</td>
                        </tr>
                        <tr class="highlighted">
                            <td>Coffee</td>
                            <td style="color:#2ecc71; font-weight:bold;"><i class="fas fa-check-circle"></i> Food</td>
                        </tr>
                        <tr class="highlighted">
                            <td>Burger</td>
                            <td style="color:#2ecc71; font-weight:bold;"><i class="fas fa-check-circle"></i> Food</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 6 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-greater-than-equal"></i> WHERE price >= 1000</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="highlighted">
                            <td>T-shirt</td>
                            <td style="color:#2ecc71; font-weight:bold;">1000 (Matched)</td>
                        </tr>
                        <tr class="dimmed" style="text-decoration: line-through;">
                            <td>Coffee</td>
                            <td style="color:#e74c3c;">300 (&lt; 1000)</td>
                        </tr>
                        <tr class="highlighted">
                            <td>Jeans</td>
                            <td style="color:#2ecc71; font-weight:bold;">4000 (Matched)</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 7 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-search-plus"></i> LIKE '%shirt%' (Matches anywhere)</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>Pattern Search</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="highlighted">
                            <td>T-<strong style="background:#ffeaa7; color:#d63031; padding:0 2px;">shirt</strong></td>
                            <td style="color:#2ecc71; font-weight:bold;"><i class="fas fa-check"></i> Matched 'shirt'</td>
                        </tr>
                        <tr class="dimmed" style="text-decoration: line-through;">
                            <td>Jeans</td>
                            <td style="color:#e74c3c;"><i class="fas fa-times"></i> No match</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 8 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-font"></i> LIKE 'C%' (Starts with C)</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>category</th>
                            <th>Pattern Search</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="highlighted">
                            <td><strong style="background:#ffeaa7; color:#d63031; padding:0 2px;">C</strong>lothing</td>
                            <td style="color:#2ecc71; font-weight:bold;"><i class="fas fa-check"></i> Starts with C</td>
                        </tr>
                        <tr class="dimmed" style="text-decoration: line-through;">
                            <td>Food</td>
                            <td style="color:#e74c3c;"><i class="fas fa-times"></i> Does not start with C</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 9 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-ban"></i> Negating with NOT category = 'Food'</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>category</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="highlighted">
                            <td>T-shirt</td>
                            <td>Clothing</td>
                            <td style="color:#2ecc71; font-weight:bold;"><i class="fas fa-check"></i> Matched (Not Food)</td>
                        </tr>
                        <tr class="dimmed" style="text-decoration: line-through;">
                            <td>Coffee</td>
                            <td>Food</td>
                            <td style="color:#e74c3c;"><i class="fas fa-times"></i> Excluded (Is Food)</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 10 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-eraser"></i> IS NULL (Finding empty fields)</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>price</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="dimmed" style="text-decoration: line-through;">
                            <td>Coffee</td>
                            <td>300</td>
                            <td style="color:#e74c3c;"><i class="fas fa-times"></i> Filled</td>
                        </tr>
                        <tr class="highlighted">
                            <td>Sticker</td>
                            <td style="background:#ffeced; border:2px dashed #e74c3c; color:#d63031; font-weight:bold; text-align:center;">NULL</td>
                            <td style="color:#2ecc71; font-weight:bold;"><i class="fas fa-check"></i> Matched NULL!</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 11 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-link"></i> WHERE char = 'Ken the Ninja' AND category = 'Food'</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>category</th>
                            <th>character_name</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="dimmed" style="text-decoration: line-through;">
                            <td>T-shirt</td>
                            <td>Clothing <span style="color:#2ecc71;">✔</span></td>
                            <td>Ken the Ninja <span style="color:#2ecc71;">✔</span></td>
                        </tr>
                        <tr class="highlighted">
                            <td>Coffee</td>
                            <td style="color:#2ecc71; font-weight:bold;">Food ✔</td>
                            <td style="color:#2ecc71; font-weight:bold;">Ken the Ninja ✔</td>
                        </tr>
                        <tr class="dimmed" style="text-decoration: line-through;">
                            <td>Coffee</td>
                            <td>Food <span style="color:#2ecc71;">✔</span></td>
                            <td>Sato <span style="color:#e74c3c;">✘</span></td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 12 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-sort-amount-down"></i> Sorting: ORDER BY price DESC</div>
                <div style="display:flex; justify-content:space-around; width:100%; gap:0.5rem; align-items:center;">
                    <div style="width:48%; text-align:center;">
                        <span style="font-size:0.65rem; font-weight:bold; color:#7f8c8d;">Unsorted List</span>
                        <table class="slide-vis-table" style="font-size:0.7rem;">
                            <tbody>
                                <tr><td>T-shirt</td><td>1000</td></tr>
                                <tr><td>Coffee</td><td>300</td></tr>
                                <tr><td>Sneakers</td><td>8000</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <div style="color:#3498db; font-size:1.2rem; font-weight:bold;"><i class="fas fa-chevron-right"></i></div>
                    <div style="width:48%; text-align:center;">
                        <span style="font-size:0.65rem; font-weight:bold; color:#2ecc71;">Sorted (DESC)</span>
                        <table class="slide-vis-table" style="font-size:0.7rem; border:1px solid #2ecc71;">
                            <tbody>
                                <tr style="background:rgba(46,204,113,0.05);"><td>Sneakers</td><td style="color:#27ae60; font-weight:bold;">8000</td></tr>
                                <tr style="background:rgba(46,204,113,0.05);"><td>T-shirt</td><td style="color:#27ae60;">1000</td></tr>
                                <tr style="background:rgba(46,204,113,0.05);"><td>Coffee</td><td style="color:#27ae60;">300</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        }
        else if (id === 13 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-cut"></i> Restricting Rows: LIMIT 5</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>name</th>
                            <th>price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="highlighted"><td>1</td><td>T-shirt</td><td>1000</td></tr>
                        <tr class="highlighted"><td>2</td><td>Coffee</td><td>300</td></tr>
                        <tr class="highlighted"><td>3</td><td>Burger</td><td>500</td></tr>
                        <tr class="highlighted"><td>4</td><td>Jeans</td><td>4000</td></tr>
                        <tr class="highlighted"><td>5</td><td>Sneakers</td><td>8000</td></tr>
                        <tr style="border-top:2px dashed #e74c3c;"><td colspan="3" style="text-align:center; color:#e74c3c; font-weight:700; background:#fdf2f2; padding:0.15rem; font-size:0.65rem;">-- LIMIT 5 CUTOFF BOUNDARY --</td></tr>
                        <tr class="dimmed" style="opacity:0.25;"><td>6</td><td>Laptop</td><td>95000</td></tr>
                        <tr class="dimmed" style="opacity:0.25;"><td>7</td><td>Coffee</td><td>300</td></tr>
                    </tbody>
                </table>
            `;
        }
    }
    else if (course === "SQL_II") {
        if (id === 15 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-filter"></i> DISTINCT: Removing Duplicate Categories</div>
                <div style="display:flex; align-items:center; justify-content:center; gap:0.75rem; width:100%;">
                    <div style="display:flex; flex-direction:column; gap:0.2rem;">
                        <span style="font-size:0.55rem; color:#7f8c8d; text-align:center;">Raw Rows</span>
                        <span class="slide-vis-flow-card">Clothing</span>
                        <span class="slide-vis-flow-card">Food</span>
                        <span class="slide-vis-flow-card">Food</span>
                        <span class="slide-vis-flow-card">Clothing</span>
                    </div>
                    <div class="slide-vis-flow-arrow" style="font-size:0.85rem;">
                        <i class="fas fa-funnel-dollar fa-spin" style="color:#e67e22; font-size:1.3rem; margin-bottom:0.2rem;"></i>
                        <span style="font-size:0.58rem; font-weight:bold; color:#e67e22;">DISTINCT</span>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:0.2rem;">
                        <span style="font-size:0.55rem; color:#2ecc71; text-align:center;">Unique Output</span>
                        <span class="slide-vis-flow-card" style="border-color:#2ecc71; background:#eafaf1; color:#27ae60; font-weight:bold;"><i class="fas fa-check-circle"></i> Clothing</span>
                        <span class="slide-vis-flow-card" style="border-color:#2ecc71; background:#eafaf1; color:#27ae60; font-weight:bold;"><i class="fas fa-check-circle"></i> Food</span>
                    </div>
                </div>
            `;
        }
        else if (id === 16 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-calculator"></i> Calculations: price * 1.10 AS price_with_tax</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>price</th>
                            <th>Math Operation</th>
                            <th class="selected-col" style="background:#ebf5fb; color:#2980b9;">price_with_tax</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>T-shirt</td>
                            <td>1000</td>
                            <td style="color:#7f8c8d;">x 1.10 =</td>
                            <td class="selected-col" style="font-weight:700;">1100</td>
                        </tr>
                        <tr>
                            <td>Coffee</td>
                            <td>300</td>
                            <td style="color:#7f8c8d;">x 1.10 =</td>
                            <td class="selected-col" style="font-weight:700;">330</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 17 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-plus-circle"></i> Aggregate Function: SUM(price)</div>
                <div class="slide-vis-agg-row">
                    <div class="slide-vis-agg-col">
                        <div class="slide-vis-agg-cell">1000</div>
                        <div class="slide-vis-agg-cell">300</div>
                        <div class="slide-vis-agg-cell">500</div>
                        <div class="slide-vis-agg-cell">4000</div>
                    </div>
                    <div class="slide-vis-agg-bracket"><i class="fas fa-chevron-right"></i></div>
                    <div class="slide-vis-agg-box">
                        <span class="slide-vis-agg-label">SUM TOTAL</span>
                        <span class="slide-vis-agg-value">5800</span>
                    </div>
                </div>
            `;
        }
        else if (id === 18 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-percentage"></i> Aggregate Function: AVG(price)</div>
                <div class="slide-vis-agg-row">
                    <div class="slide-vis-agg-col">
                        <div class="slide-vis-agg-cell">1000</div>
                        <div class="slide-vis-agg-cell">300</div>
                        <div class="slide-vis-agg-cell">500</div>
                    </div>
                    <div class="slide-vis-agg-bracket"><i class="fas fa-chevron-right"></i></div>
                    <div class="slide-vis-agg-box" style="border-color:#3498db; background:#ebf5fb;">
                        <span class="slide-vis-agg-label" style="color:#2980b9;">AVERAGE (AVG)</span>
                        <span class="slide-vis-agg-value" style="color:#2980b9;">600</span>
                    </div>
                </div>
            `;
        }
        else if (id === 19 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-list-ol"></i> Aggregate Function: COUNT(*)</div>
                <div class="slide-vis-agg-row">
                    <div class="slide-vis-agg-col" style="min-width:7.5rem;">
                        <div class="slide-vis-agg-cell">Row 1: T-shirt</div>
                        <div class="slide-vis-agg-cell">Row 2: Coffee</div>
                        <div class="slide-vis-agg-cell">Row 3: Burger</div>
                    </div>
                    <div class="slide-vis-agg-bracket"><i class="fas fa-chevron-right"></i></div>
                    <div class="slide-vis-agg-box" style="border-color:#e67e22; background:#fff5eb;">
                        <span class="slide-vis-agg-label" style="color:#d35400;">COUNT TOTAL</span>
                        <span class="slide-vis-agg-value" style="color:#e67e22;">3 rows</span>
                    </div>
                </div>
            `;
        }
        else if (id === 20 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-compress-arrows-alt"></i> Aggregates: MAX(price) & MIN(price)</div>
                <table class="slide-vis-table" style="max-width:250px; margin:0 auto;">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>Coffee</td><td style="color:#3498db; font-weight:bold;"><i class="fas fa-arrow-down"></i> 300 (MIN)</td></tr>
                        <tr><td>T-shirt</td><td>1000</td></tr>
                        <tr><td>Jeans</td><td>4000</td></tr>
                        <tr><td>Sneakers</td><td style="color:#e74c3c; font-weight:bold;"><i class="fas fa-arrow-up"></i> 8000 (MAX)</td></tr>
                    </tbody>
                </table>
            `;
        }
        else if ((id === 21 || id === 22 || id === 23 || id === 24) && slideIndex === 0) {
            container.style.display = 'flex';
            const isHaving = id === 23 || id === 24;
            html = `
                <div class="slide-vis-title"><i class="fas fa-boxes"></i> GROUP BY category ${isHaving ? ' + HAVING SUM(price) >= 5000' : ''}</div>
                <div class="slide-vis-groups">
                    <div class="slide-vis-group-box">
                        <span class="slide-vis-group-header">Clothing</span>
                        <span class="slide-vis-group-item">T-shirt: 1000</span>
                        <span class="slide-vis-group-item">Jeans: 4000</span>
                        <span style="font-size:0.65rem; font-weight:bold; color:#27ae60;">SUM spend: 5000</span>
                        ${isHaving ? '<span style="font-size:0.55rem; color:#2ecc71; font-weight:bold;"><i class="fas fa-check"></i> Kept (>= 5000)</span>' : ''}
                    </div>
                    <div class="slide-vis-group-box" style="${isHaving ? 'opacity:0.3; text-decoration:line-through;' : ''}">
                        <span class="slide-vis-group-header" style="background:#f1f2f6; border-color:#bdc3c7; color:#57606f;">Food</span>
                        <span class="slide-vis-group-item">Coffee: 300</span>
                        <span class="slide-vis-group-item">Burger: 500</span>
                        <span style="font-size:0.65rem; font-weight:bold; color:#7f8c8d;">SUM spend: 800</span>
                        ${isHaving ? '<span style="font-size:0.55rem; color:#e74c3c; font-weight:bold;"><i class="fas fa-times-circle"></i> HAVING Filtered Out!</span>' : ''}
                    </div>
                </div>
            `;
        }
    }
    else if (course === "SQL_III") {
        if (id === 26 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-level-down-alt"></i> Subquery: Multi-Phase Processing</div>
                <div style="display:flex; flex-direction:column; gap:0.4rem; width:100%; align-items:center;">
                    <div class="slide-vis-flow-card" style="border-color:#e67e22; background:#fff5eb; width:90%; text-align:center;">
                        <div style="font-size:0.6rem; font-weight:bold; color:#d35400;">PHASE 1: INNER SUBQUERY</div>
                        <code>SELECT AVG(height) FROM players;</code>
                        <div style="font-size:0.8rem; font-weight:bold; color:#e67e22; margin-top:0.15rem;"><i class="fas fa-arrow-right"></i> Returns: 201cm</div>
                    </div>
                    <div style="font-size:0.9rem; color:#3498db; margin:-0.15rem 0;"><i class="fas fa-arrow-down"></i></div>
                    <div class="slide-vis-flow-card" style="border-color:#3498db; background:#ebf5fb; width:90%; text-align:center;">
                        <div style="font-size:0.6rem; font-weight:bold; color:#2980b9;">PHASE 2: OUTER QUERY FILTER</div>
                        <code>SELECT * FROM players WHERE height > <strong style="color:#d35400;">201</strong>;</code>
                        <div style="font-size:0.65rem; color:#2980b9; margin-top:0.15rem;">Selects name & heights strictly taller than 201cm!</div>
                    </div>
                </div>
            `;
        }
        else if ((id === 29 || id === 30 || id === 31 || id === 32) && slideIndex === 0) {
            container.style.display = 'flex';
            const isLeftJoin = id === 31;
            html = `
                <div class="slide-vis-title"><i class="fas fa-link"></i> ${isLeftJoin ? 'LEFT JOIN' : 'INNER JOIN'} Table Mapping</div>
                <div class="slide-vis-join-row">
                    <div class="slide-vis-join-table-box">
                        <span class="slide-vis-join-table-title" style="background:#3498db;">players</span>
                        <span style="font-size:0.62rem; padding:0.25rem; font-family:var(--font-mono); border-bottom:1px solid #edf2f7; display:flex; justify-content:space-between;">
                            <span>Jordan</span><span style="color:#e67e22; font-weight:bold;">c_id: 1</span>
                        </span>
                        <span style="font-size:0.62rem; padding:0.25rem; font-family:var(--font-mono); border-bottom:1px solid #edf2f7; display:flex; justify-content:space-between;">
                            <span>Watanabe</span><span style="color:#e67e22; font-weight:bold;">c_id: 2</span>
                        </span>
                        ${isLeftJoin ? `
                        <span style="font-size:0.62rem; padding:0.25rem; font-family:var(--font-mono); display:flex; justify-content:space-between; background:rgba(231,76,60,0.05);">
                            <span>Luol Deng</span><span style="color:#e74c3c; font-weight:bold;">team_id: NULL</span>
                        </span>` : ''}
                    </div>
                    <div class="slide-vis-join-arrow"><i class="fas fa-exchange-alt"></i></div>
                    <div class="slide-vis-join-table-box">
                        <span class="slide-vis-join-table-title" style="background:#2ecc71;">countries / teams</span>
                        <span style="font-size:0.62rem; padding:0.25rem; font-family:var(--font-mono); border-bottom:1px solid #edf2f7; display:flex; justify-content:space-between;">
                            <span style="color:#e67e22; font-weight:bold;">id: 1</span><span>USA</span>
                        </span>
                        <span style="font-size:0.62rem; padding:0.25rem; font-family:var(--font-mono); display:flex; justify-content:space-between;">
                            <span style="color:#e67e22; font-weight:bold;">id: 2</span><span>Japan</span>
                        </span>
                    </div>
                </div>
                <div style="font-size:0.65rem; color:#7f8c8d; text-align:center;">
                    ${isLeftJoin ? '<strong style="color:#e74c3c;">Luol Deng (LEFT row)</strong> is kept even with no matching team. Team Name is padded with <span style="color:#d63031; font-style:italic; font-weight:bold;">NULL</span>.' : 'Rows combine only where country IDs match perfectly on both sides.'}
                </div>
            `;
        }
    }
    else if (course === "SQL_IV") {
        if (id === 43 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-plus"></i> Write Operations: INSERT INTO</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>name</th>
                            <th>price</th>
                            <th>character_name</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>11</td><td>Whiteboard</td><td>5000</td><td>Master White</td></tr>
                        <tr><td>12</td><td>Notebook</td><td>400</td><td>Baby Ninja</td></tr>
                        <tr style="background:#eafaf1; border:2px solid #2ecc71; font-weight:bold; animation:heartbeat 2s infinite;">
                            <td>14 <span style="font-size:0.55rem; color:#27ae60;">[NEW]</span></td>
                            <td>Cookie</td>
                            <td>150</td>
                            <td>Sato</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 44 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-pen"></i> Write Operations: UPDATE SET</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>name</th>
                            <th>price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>4</td><td>Jeans</td><td>4000</td></tr>
                        <tr style="background:#fffcf0; border:1px solid #f1c40f;">
                            <td>5</td>
                            <td>Sneakers</td>
                            <td>
                                <span style="text-decoration:line-through; color:#e74c3c; font-weight:bold;">8000</span>
                                <i class="fas fa-long-arrow-alt-right" style="color:#27ae60; margin:0 3px;"></i>
                                <span style="color:#2ecc71; font-weight:bold; font-size:0.85rem;">7500</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div style="font-size:0.65rem; color:#d35400; text-align:center; font-weight:bold;">
                    ⚠️ CRITICAL: Always use a WHERE filter (e.g. WHERE id = 5) to avoid changing all rows!
                </div>
            `;
        }
        else if ((id === 45 || id === 46) && slideIndex === 0) {
            container.style.display = 'flex';
            const targetRow = id === 45 ? `
                <tr style="text-decoration:line-through; background:#fdf2f2; opacity:0.6; border:1px dashed #e74c3c;">
                    <td>7 <span style="font-size:0.55rem; color:#e74c3c;">[DELETED]</span></td>
                    <td>Coffee</td>
                    <td>Sato</td>
                </tr>
            ` : `
                <tr style="text-decoration:line-through; background:#fdf2f2; opacity:0.6; border:1px dashed #e74c3c;">
                    <td>13 <span style="font-size:0.55rem; color:#e74c3c;">[DELETED]</span></td>
                    <td>Tote Bag</td>
                    <td>Baby Ninja</td>
                </tr>
            `;
            html = `
                <div class="slide-vis-title"><i class="fas fa-trash-alt"></i> Write Operations: DELETE FROM</div>
                <table class="slide-vis-table">
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>name</th>
                            <th>character_name</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>6</td><td>Laptop</td><td>Master White</td></tr>
                        ${targetRow}
                    </tbody>
                </table>
                <div style="font-size:0.65rem; color:#c0392b; text-align:center; font-weight:bold;">
                    ⚠️ CRITICAL: Always use a WHERE filter (e.g. WHERE id = ${id === 45 ? 7 : 13}) to avoid deleting all data!
                </div>
            `;
        }
        else if (id === 47 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-random"></i> Conditional Queries: CASE WHEN THEN END</div>
                <table class="slide-vis-table" style="max-width:90%;">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>price</th>
                            <th style="color:#00b894; font-weight:bold;">price_category [CALCULATED]</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Sneakers</td>
                            <td>8000</td>
                            <td><span style="background:linear-gradient(135deg, gold, orange); color:#000; padding:2px 8px; border-radius:4px; font-weight:700; font-size:0.7rem;"><i class="fas fa-crown"></i> Premium</span></td>
                        </tr>
                        <tr>
                            <td>T-shirt</td>
                            <td>1000</td>
                            <td><span style="background:#3498db; color:#fff; padding:2px 8px; border-radius:4px; font-weight:700; font-size:0.7rem;">Standard</span></td>
                        </tr>
                        <tr>
                            <td>Coffee</td>
                            <td>300</td>
                            <td><span style="background:#7f8c8d; color:#fff; padding:2px 8px; border-radius:4px; font-weight:700; font-size:0.7rem;">Budget</span></td>
                        </tr>
                    </tbody>
                </table>
                <div style="font-size:0.62rem; color:#7f8c8d; text-align:center;">
                    🔄 <strong>Smart Gate</strong>: The database engine inspects price on each row and channels it to the matching label track!
                </div>
            `;
        }
        else if (id === 48 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-sitemap"></i> Advanced Joins: SELF-JOIN Org Chart</div>
                <div style="display:flex; gap:1rem; align-items:center; width:100%; justify-content:center; flex-wrap:wrap; margin:0.25rem 0;">
                    <!-- Virtual Table A: emp -->
                    <div style="border:1px dashed #3498db; padding:0.4rem; border-radius:6px; background:rgba(52, 152, 219, 0.03);">
                        <div style="font-size:0.6rem; font-weight:bold; color:#3498db; text-align:center; text-transform:uppercase;">emp (Employees Copy)</div>
                        <table class="slide-vis-table" style="font-size:0.65rem; min-width:140px;">
                            <thead><tr><th>name</th><th>manager_id</th></tr></thead>
                            <tbody>
                                <tr style="background:#e8f4fd;"><td>Bob Jones</td><td>1</td></tr>
                                <tr><td>Charlie</td><td>2</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <!-- Connector arrow -->
                    <div style="font-size:1.5rem; color:#2ecc71;"><i class="fas fa-long-arrow-alt-right"></i></div>
                    <!-- Virtual Table B: mgr -->
                    <div style="border:1px dashed #e67e22; padding:0.4rem; border-radius:6px; background:rgba(230, 126, 34, 0.03);">
                        <div style="font-size:0.6rem; font-weight:bold; color:#e67e22; text-align:center; text-transform:uppercase;">mgr (Managers Copy)</div>
                        <table class="slide-vis-table" style="font-size:0.65rem; min-width:140px;">
                            <thead><tr><th>id</th><th>name</th></tr></thead>
                            <tbody>
                                <tr style="background:#fdf5e6;"><td>1</td><td>Alice Smith (CEO)</td></tr>
                                <tr><td>2</td><td>Bob Jones (Mgr)</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div style="font-size:0.62rem; color:#2ecc71; font-weight:bold; text-align:center;">
                    🔗 Match: emp.manager_id = mgr.id ➔ Bob reports to Alice, Charlie reports to Bob!
                </div>
            `;
        }
        else if (id === 49 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-link"></i> Advanced Joins: 3-TABLE JOIN</div>
                <div style="display:flex; gap:0.5rem; align-items:center; justify-content:center; width:100%; flex-wrap:wrap; margin:0.25rem 0;">
                    <!-- Table 1: players -->
                    <div style="border:1px solid #3498db; padding:0.3rem; border-radius:4px; background:rgba(52,152,219,0.02); font-size:0.6rem;">
                        <strong style="color:#3498db;">players</strong><br>
                        Michael Jordan (T_ID:1, C_ID:1)
                    </div>
                    <div style="font-size:0.8rem; color:#95a5a6;"><i class="fas fa-plus"></i></div>
                    <!-- Table 2: teams -->
                    <div style="border:1px solid #e74c3c; padding:0.3rem; border-radius:4px; background:rgba(231,76,60,0.02); font-size:0.6rem;">
                        <strong style="color:#e74c3c;">teams</strong><br>
                        ID 1: Red Warriors
                    </div>
                    <div style="font-size:0.8rem; color:#95a5a6;"><i class="fas fa-plus"></i></div>
                    <!-- Table 3: countries -->
                    <div style="border:1px solid #2ecc71; padding:0.3rem; border-radius:4px; background:rgba(46,204,113,0.02); font-size:0.6rem;">
                        <strong style="color:#2ecc71;">countries</strong><br>
                        ID 1: USA
                    </div>
                </div>
                <!-- Master Output Row -->
                <div style="width:90%; padding:0.4rem; background:#f8f9fa; border:1px solid #e1e8ed; border-radius:4px; text-align:center; font-size:0.68rem; font-weight:bold; box-shadow:inset 0 1px 2px rgba(0,0,0,0.02); margin-top:0.25rem;">
                    💡 Unified Roster Output:<br>
                    <span style="color:#3498db;">Michael Jordan</span> | <span style="color:#e74c3c;">Red Warriors</span> | <span style="color:#2ecc71;">USA</span>
                </div>
            `;
        }
        else if (id === 68 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-door-closed"></i> Anti-Join: Finding Unmatched Records</div>
                <div style="display:flex; gap:0.5rem; align-items:center; justify-content:center; width:100%; flex-wrap:wrap; margin:0.25rem 0;">
                    <!-- Table A: Left (players) -->
                    <div style="border:1px solid #3498db; padding:0.35rem; border-radius:4px; background:rgba(52,152,219,0.02); text-align:center; font-size:0.6rem;">
                        <strong style="color:#3498db;">players (Left Table)</strong><br>
                        Luol Deng (T_ID: NULL)<br>
                        Yao Ming (T_ID: NULL)
                    </div>
                    <!-- Connector arrow -->
                    <div style="font-size:1.2rem; color:#e74c3c;"><i class="fas fa-arrow-alt-circle-right"></i></div>
                    <!-- Filter result -->
                    <div style="border:2px solid #e74c3c; padding:0.35rem; border-radius:4px; background:#fdf2f2; text-align:center; font-size:0.6rem; font-weight:bold;">
                        <strong style="color:#e74c3c;"><i class="fas fa-ban"></i> Filter: team_id IS NULL</strong><br>
                        ✅ Luol Deng<br>
                        ✅ Yao Ming
                    </div>
                </div>
                <div style="font-size:0.62rem; color:#7f8c8d; text-align:center;">
                    💡 Retains ONLY the left rows that have **no matching keys** in the right table!
                </div>
            `;
        }
    }
    else if (course === "SQL_VI") {
        if (id === 50 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-random"></i> Multiple Conditions: CASE WHEN AND THEN</div>
                <table class="slide-vis-table" style="max-width:95%;">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>category</th>
                            <th>price</th>
                            <th style="color:#00b894; font-weight:bold;">detailed_tier [CALCULATED]</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="background:rgba(0,184,148,0.05);">
                            <td>Laptop</td>
                            <td>Electronics</td>
                            <td>95000</td>
                            <td><span style="background:linear-gradient(135deg, gold, orange); color:#000; padding:2px 8px; border-radius:4px; font-weight:700; font-size:0.65rem;"><i class="fas fa-crown"></i> Premium Electronics</span></td>
                        </tr>
                        <tr>
                            <td>Sneakers</td>
                            <td>Clothing</td>
                            <td>8000</td>
                            <td><span style="background:#e67e22; color:#fff; padding:2px 8px; border-radius:4px; font-weight:700; font-size:0.65rem;">Expensive</span></td>
                        </tr>
                        <tr>
                            <td>Coffee</td>
                            <td>Food</td>
                            <td>300</td>
                            <td><span style="background:#7f8c8d; color:#fff; padding:2px 8px; border-radius:4px; font-weight:700; font-size:0.65rem;">Standard</span></td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id === 51 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-coins"></i> Dynamic Pivot: SUM(CASE WHEN)</div>
                <div style="display:flex; justify-content:space-around; align-items:center; width:100%; gap:0.5rem; margin:0.3rem 0;">
                    <div style="border:1px dashed #3498db; padding:0.4rem; border-radius:6px; background:rgba(52,152,219,0.02); text-align:center;">
                        <div style="font-size:0.6rem; font-weight:bold; color:#3498db; text-transform:uppercase;">Food Register Slot</div>
                        <span style="font-size:0.85rem; font-weight:bold; color:#2980b9;">$300 + $500 + $300 = $1100</span>
                    </div>
                    <div style="font-size:1.2rem; color:#95a5a6;"><i class="fas fa-exchange-alt"></i></div>
                    <div style="border:1px dashed #e67e22; padding:0.4rem; border-radius:6px; background:rgba(230,126,34,0.02); text-align:center;">
                        <div style="font-size:0.6rem; font-weight:bold; color:#e67e22; text-transform:uppercase;">Clothing Register Slot</div>
                        <span style="font-size:0.85rem; font-weight:bold; color:#d35400;">$1000 + $4000 + $8000 = $13000</span>
                    </div>
                </div>
                <div style="font-size:0.6rem; color:#7f8c8d; text-align:center;">
                    💡 Sums are filtered dynamically row-by-row into custom columns!
                </div>
            `;
        }
        else if (id === 52 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-clipboard-list"></i> Conditional Counts: COUNT(CASE WHEN)</div>
                <table class="slide-vis-table" style="max-width:90%;">
                    <thead>
                        <tr>
                            <th>character_name</th>
                            <th style="color:#2ecc71;">premium_count (>=1000)</th>
                            <th style="color:#e67e22;">budget_count (&lt;1000)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="background:rgba(46,204,113,0.05);">
                            <td>Ken the Ninja</td>
                            <td><strong>4</strong> (T-shirt, Sneakers, Keyboard, Whiteboard)</td>
                            <td><strong>2</strong> (Coffee, Burger)</td>
                        </tr>
                        <tr>
                            <td>Sato</td>
                            <td><strong>1</strong> (Jeans)</td>
                            <td><strong>1</strong> (Coffee)</td>
                        </tr>
                    </tbody>
                </table>
            `;
        }
        else if (id >= 53 && id <= 57 && slideIndex === 0) {
            container.style.display = 'flex';
            const cteNames = {
                53: 'high_value_purchases',
                54: 'character_totals',
                55: 'food_purchases, high_food',
                56: 'emp_counts',
                57: 'average_spend'
            };
            const cteQuery = {
                53: 'SELECT name, price FROM high_value_purchases',
                54: 'SELECT character_name, total_spend FROM character_totals',
                55: 'SELECT name, price FROM high_food',
                56: 'SELECT emp.name, ec.direct_reports FROM employees ...',
                57: 'SELECT p.name, round(p.price - a.avg_price, 2) FROM ...'
            };
            html = `
                <div class="slide-vis-title"><i class="fas fa-paste"></i> Common Table Expression (CTE) Scratchpad</div>
                <div style="display:flex; gap:0.5rem; width:100%; justify-content:center; align-items:stretch; margin:0.25rem 0;">
                    <!-- CTE Scratchpad -->
                    <div style="border:2px solid #f1c40f; padding:0.4rem; border-radius:6px; background:#fffdf0; box-shadow:0 4px 6px rgba(0,0,0,0.05); position:relative; min-width:140px;">
                        <div style="font-size:0.52rem; font-weight:800; color:#f39c12; text-transform:uppercase; text-align:center;"><i class="fas fa-thumbtack"></i> CTE Scratchpad</div>
                        <div style="font-size:0.52rem; color:#7f8c8d; text-align:center; margin-bottom:0.25rem;">[${cteNames[id]}]</div>
                        <table class="slide-vis-table" style="font-size:0.58rem; min-width:120px; background:#fff;">
                            <thead><tr><th>Temp Col</th><th>Temp Agg</th></tr></thead>
                            <tbody>
                                <tr><td>Filtered Row A</td><td>Aggregated Result A</td></tr>
                                <tr><td>Filtered Row B</td><td>Aggregated Result B</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <!-- Connector arrow -->
                    <div style="display:flex; align-items:center; font-size:1.5rem; color:#f1c40f;"><i class="fas fa-long-arrow-alt-right"></i></div>
                    <!-- Main Query Reader -->
                    <div style="border:1px solid #3498db; padding:0.4rem; border-radius:6px; background:rgba(52, 152, 219, 0.03); min-width:140px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
                        <div style="font-size:0.52rem; font-weight:800; color:#3498db; text-transform:uppercase;">Main Outer Query</div>
                        <span style="font-size:0.58rem; color:#2c3e50; font-weight:bold; margin-top:0.3rem; font-family:monospace; line-height:1.2;">${cteQuery[id]}</span>
                        <div style="font-size:0.52rem; color:#2ecc71; font-weight:bold; margin-top:0.3rem;"><i class="fas fa-check"></i> Reads CTE Scratchpad!</div>
                    </div>
                </div>
            `;
        }
    }
    else if (course === "SQL_VII") {
        if (id >= 58 && id <= 61 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-list-ol"></i> Window Functions: ROW_NUMBER() and RANKs</div>
                <table class="slide-vis-table" style="max-width:95%; font-size:0.65rem;">
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>price</th>
                            <th style="color:#3498db; font-weight:700;">ROW_NUM</th>
                            <th style="color:#e67e22; font-weight:700;">RANK() [Gaps]</th>
                            <th style="color:#9b59b6; font-weight:700;">DENSE_RANK()</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>Sneakers</td><td>8000</td><td>1</td><td>1</td><td>1</td></tr>
                        <tr style="background:rgba(230,126,34,0.04); font-weight:bold;"><td>Whiteboard</td><td>5000</td><td>2</td><td>2 <span style="font-size:0.5rem; color:#e67e22;">(Tie)</span></td><td>2</td></tr>
                        <tr style="background:rgba(230,126,34,0.04); font-weight:bold;"><td>Another Item</td><td>5000</td><td>3</td><td>2 <span style="font-size:0.5rem; color:#e67e22;">(Tie)</span></td><td>2</td></tr>
                        <tr><td>Jeans</td><td>4000</td><td>4</td><td>4 <span style="font-size:0.5rem; color:#7f8c8d;">(Gap)</span></td><td>3</td></tr>
                    </tbody>
                </table>
            `;
        }
        else if ((id === 62 || id === 63) && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-people-arrows"></i> Time-Offset Analytics: LAG and LEAD</div>
                <div style="display:flex; flex-direction:column; gap:0.25rem; width:95%; justify-content:center; align-items:center; margin:0.25rem 0;">
                    <div style="display:flex; justify-content:center; align-items:stretch; gap:0.4rem; width:100%;">
                        <!-- Row 1 -->
                        <div style="border:1px solid #bdc3c7; padding:0.35rem; border-radius:4px; background:#fff; text-align:center; font-size:0.6rem; min-width:85px; opacity:0.8;">
                            <strong>Row N-1</strong><br>
                            T-shirt ($1000)
                        </div>
                        <!-- Link arrow -->
                        <div style="display:flex; flex-direction:column; justify-content:center; font-size:0.85rem; color:#2ecc71;">
                            <i class="fas fa-arrow-down"></i> <span style="font-size:0.5rem; font-weight:bold;">LAG(1)</span>
                        </div>
                        <!-- Row 2 -->
                        <div style="border:2px solid #3498db; padding:0.35rem; border-radius:4px; background:rgba(52,152,219,0.05); text-align:center; font-size:0.6rem; min-width:85px; font-weight:bold; box-shadow:0 2px 4px rgba(0,0,0,0.05);">
                            <strong>Current Row N</strong><br>
                            Coffee ($300)<br>
                            <span style="font-size:0.52rem; color:#27ae60;">prev: $1000 (LAG)</span><br>
                            <span style="font-size:0.52rem; color:#e67e22;">next: $500 (LEAD)</span>
                        </div>
                        <!-- Link arrow -->
                        <div style="display:flex; flex-direction:column; justify-content:center; font-size:0.85rem; color:#e67e22;">
                            <i class="fas fa-arrow-up"></i> <span style="font-size:0.5rem; font-weight:bold;">LEAD(1)</span>
                        </div>
                        <!-- Row 3 -->
                        <div style="border:1px solid #bdc3c7; padding:0.35rem; border-radius:4px; background:#fff; text-align:center; font-size:0.6rem; min-width:85px; opacity:0.8;">
                            <strong>Row N+1</strong><br>
                            Burger ($500)
                        </div>
                    </div>
                </div>
            `;
        }
        else if (id >= 64 && id <= 67 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-snowplow"></i> Cumulative sums & Rolling Windows</div>
                <table class="slide-vis-table" style="max-width:95%; font-size:0.65rem;">
                    <thead>
                        <tr>
                            <th>purchased_at</th>
                            <th>price</th>
                            <th style="color:#2ecc71; font-weight:bold;">SUM(price) OVER() [Running Total]</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>2025-05-01</td><td>1000</td><td>1000</td></tr>
                        <tr style="background:rgba(46,204,113,0.03);"><td>2025-05-02</td><td>300</td><td>1300 <span style="font-size:0.5rem; color:#27ae60;">($1000+$300)</span></td></tr>
                        <tr style="background:rgba(46,204,113,0.06); font-weight:bold;"><td>2025-05-03</td><td>500</td><td>1800 <span style="font-size:0.5rem; color:#27ae60;">($1300+$500)</span></td></tr>
                    </tbody>
                </table>
            `;
        }
    }
    else if (course === "SQL_VIII") {
        if (id === 69 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-filter"></i> List Matching: IN ('Food', 'Electronics')</div>
                <div style="display:flex; justify-content:center; align-items:center; gap:0.6rem; width:100%; margin:0.25rem 0;">
                    <div style="font-size:0.65rem; font-weight:bold; border:1px solid #bdc3c7; padding:0.3rem; border-radius:4px; background:#fff;">category: 'Food' ➔ <span style="color:#2ecc71; font-weight:bold;">MATCH!</span></div>
                    <div style="font-size:0.65rem; font-weight:bold; border:1px solid #bdc3c7; padding:0.3rem; border-radius:4px; background:#fff;">category: 'Sundries' ➔ <span style="color:#e74c3c; font-weight:bold;">SKIP</span></div>
                </div>
            `;
        }
        else if (id === 70 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-arrows-alt-h"></i> Range Filter: BETWEEN 1000 AND 5000</div>
                <div style="width:90%; border:1px solid #bdc3c7; padding:0.35rem; border-radius:4px; background:#f8f9fa; position:relative; margin:0.25rem 0;">
                    <div style="display:flex; justify-content:space-between; font-size:0.55rem; color:#7f8c8d; font-weight:bold;">
                        <span>$0 (Lower Limit)</span>
                        <span>$1000 [INCLUSIVE]</span>
                        <span>$5000 [INCLUSIVE]</span>
                        <span>$10000+</span>
                    </div>
                    <div style="height:8px; border-radius:4px; background:#bdc3c7; position:relative; margin-top:3px;">
                        <div style="position:absolute; left:20%; right:50%; top:0; bottom:0; background:linear-gradient(90deg, #2ecc71, #27ae60); border-radius:4px; box-shadow:0 0 4px #2ecc71;"></div>
                    </div>
                </div>
            `;
        }
        else if (id === 71 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-check-double"></i> Row Existence: EXISTS (Subquery)</div>
                <div style="display:flex; justify-content:center; align-items:center; gap:0.5rem; width:100%; margin:0.25rem 0;">
                    <div style="border:1px solid #3498db; padding:0.35rem; border-radius:4px; font-size:0.6rem; font-weight:bold; background:rgba(52,152,219,0.02);">
                        Alice Smith (CEO)
                    </div>
                    <div style="font-size:1rem; color:#2ecc71;"><i class="fas fa-arrow-right"></i></div>
                    <div style="border:1px solid #2ecc71; padding:0.35rem; border-radius:4px; font-size:0.6rem; font-weight:bold; background:#eafaf1; color:#27ae60;">
                        EXISTS (manager_id = 1) ➔ <i class="fas fa-check-circle"></i> TRUE (Bob reports to Alice)
                    </div>
                </div>
            `;
        }
        else if (id === 72 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-umbrella"></i> Null Cleansing: COALESCE(price, 0)</div>
                <div style="display:flex; justify-content:center; align-items:center; gap:0.6rem; width:100%; margin:0.25rem 0;">
                    <div style="font-size:0.6rem; border:1px solid #bdc3c7; padding:0.3rem; border-radius:4px; background:#fff; text-align:center;">
                        Raw: <span style="font-style:italic; font-weight:bold; color:#e74c3c;">NULL</span>
                    </div>
                    <div style="font-size:1.2rem; color:#3498db;"><i class="fas fa-long-arrow-alt-right"></i></div>
                    <div style="font-size:0.6rem; border:2px solid #2ecc71; padding:0.3rem; border-radius:4px; background:#eafaf1; font-weight:bold; text-align:center; color:#27ae60;">
                        Cleaned fallback: <i class="fas fa-check"></i> <strong>0</strong>
                    </div>
                </div>
            `;
        }
        else if (id >= 73 && id <= 75 && slideIndex === 0) {
            container.style.display = 'flex';
            const operationNames = {
                73: 'UNION / UNION ALL (Vertical Stacking)',
                74: 'INTERSECT (Row Overlap / Intersection)',
                75: 'EXCEPT (Row Difference / Subtraction)'
            };
            const operationDetails = {
                73: 'Stacks dataset A vertically on top of dataset B, removing or keeping duplicates.',
                74: 'Returns only the rows that exist in BOTH dataset A and dataset B.',
                75: 'Subtracts matching rows: returns rows in A that do NOT exist in B.'
            };
            html = `
                <div class="slide-vis-title"><i class="fas fa-layer-group"></i> Set Operation: ${operationNames[id]}</div>
                <div style="display:flex; flex-direction:column; align-items:center; width:95%; margin:0.25rem 0; gap:0.25rem; font-size:0.65rem; font-weight:bold; color:#2c3e50; text-align:center;">
                    <div style="width:100%; padding:0.35rem; border:1px solid #bdc3c7; border-radius:4px; background:#fff; box-shadow:0 1px 2px rgba(0,0,0,0.02);">
                        ${operationDetails[id]}
                    </div>
                </div>
            `;
        }
    }
    else if (course === "SQL_IX") {
        if (id >= 76 && id <= 78 && slideIndex === 0) {
            container.style.display = 'flex';
            const textExamples = {
                76: 'UPPER(\'Coffee\') ➔ <strong>COFFEE</strong> | LOWER(\'Food\') ➔ <strong>food</strong>',
                77: 'CONCAT(\'Sato\', \' - \', \'Jeans\') ➔ <strong>Sato - Jeans</strong>',
                78: 'TRIM(\' Coffee \') ➔ <strong>Coffee</strong> | LENGTH(\'Coffee\') ➔ <strong>6</strong>'
            };
            html = `
                <div class="slide-vis-title"><i class="fas fa-file-signature"></i> String cleanups & Formatting</div>
                <div style="width:90%; padding:0.4rem; background:#fff; border:1px solid #3498db; border-radius:6px; text-align:center; font-size:0.65rem; font-weight:bold; box-shadow:0 2px 4px rgba(0,0,0,0.02); margin:0.25rem 0;">
                    💡 String Execution Result:<br>
                    <span style="color:#3498db; font-family:monospace; font-size:0.75rem;">${textExamples[id]}</span>
                </div>
            `;
        }
        else if (id >= 79 && id <= 81 && slideIndex === 0) {
            container.style.display = 'flex';
            const dateExamples = {
                79: 'EXTRACT(YEAR FROM \'2025-05-15\') ➔ <strong style="color:#2ecc71;">2025</strong>',
                80: 'DATE_TRUNC(\'month\', \'2025-05-15\') ➔ <strong style="color:#3498db;">2025-05-01</strong>',
                81: 'Filter: purchased_at &gt;= \'2025-05-10\' ➔ <strong style="color:#e67e22;">May 10th and later</strong>'
            };
            html = `
                <div class="slide-vis-title"><i class="fas fa-calendar-check"></i> Date & Timestamp Analytics</div>
                <div style="width:90%; padding:0.4rem; background:#fff; border:1px solid #2ecc71; border-radius:6px; text-align:center; font-size:0.65rem; font-weight:bold; box-shadow:0 2px 4px rgba(0,0,0,0.02); margin:0.25rem 0;">
                    📅 Date Execution Result:<br>
                    <span style="color:#2ecc71; font-family:monospace; font-size:0.75rem;">${dateExamples[id]}</span>
                </div>
            `;
        }
        else if (id === 82 && slideIndex === 0) {
            container.style.display = 'flex';
            html = `
                <div class="slide-vis-title"><i class="fas fa-th-large"></i> CROSS JOIN: Cartesian Product Combinations</div>
                <div style="display:flex; gap:0.5rem; width:100%; justify-content:center; align-items:stretch; margin:0.25rem 0;">
                    <!-- Table A -->
                    <div style="border:1px solid #3498db; padding:0.35rem; border-radius:4px; background:rgba(52,152,219,0.02); font-size:0.55rem; min-width:80px; text-align:center;">
                        <strong style="color:#3498db;">Items (3 Rows)</strong><br>
                        Dress, Coat, Shoes
                    </div>
                    <div style="display:flex; align-items:center; font-size:1rem; color:#95a5a6;"><i class="fas fa-times"></i></div>
                    <!-- Table B -->
                    <div style="border:1px solid #2ecc71; padding:0.35rem; border-radius:4px; background:rgba(46,204,113,0.02); font-size:0.55rem; min-width:80px; text-align:center;">
                        <strong style="color:#2ecc71;">Users (7 Rows)</strong><br>
                        Alice, Bob, Charlie...
                    </div>
                    <div style="display:flex; align-items:center; font-size:1rem; color:#95a5a6;"><i class="fas fa-equals"></i></div>
                    <!-- Output -->
                    <div style="border:2px solid #e67e22; padding:0.35rem; border-radius:4px; background:#fffcf0; font-size:0.55rem; min-width:90px; text-align:center; font-weight:bold;">
                        <strong style="color:#e67e22;">Output Matrix</strong><br>
                        Dress x Alice<br>
                        Dress x Bob...<br>
                        <span style="color:#d35400; font-size:0.58rem;">(Total 21 Combinations!)</span>
                    </div>
                </div>
            `;
        }
    }
    
    if (html) {
        container.innerHTML = html;
        container.style.display = 'flex';
    }
}

function renderSlide() {
    const lesson = CURRICULUM[currentLessonIndex];
    const slide = lesson.slides[currentSlideIndex];
    
    document.getElementById('slideCategory').innerText = `${lesson.category} • ${lesson.level}`;
    document.getElementById('slideSteps').innerText = `Slide ${currentSlideIndex + 1} of ${lesson.slides.length}`;
    document.getElementById('slideTitle').innerText = slide.title;
    document.getElementById('slideDescription').innerHTML = slide.description;
    
    // Code snippet
    const codeContainer = document.getElementById('slideCodeContainer');
    if (slide.code) {
        codeContainer.innerHTML = `<pre class="code-syntax">${slide.code}</pre>`;
        codeContainer.style.display = 'block';
    } else {
        codeContainer.style.display = 'none';
    }
    
    // Dynamic Slide Visualizer Diagram
    renderSlideVisualizer(lesson, currentSlideIndex);
    
    // Bullets list
    const pointsContainer = document.getElementById('slidePoints');
    pointsContainer.innerHTML = '';
    if (slide.bullets && slide.bullets.length > 0) {
        slide.bullets.forEach(bullet => {
            const item = document.createElement('div');
            item.className = 'slide-point-item';
            item.innerHTML = `<i class="fas fa-chevron-right"></i> <span>${bullet}</span>`;
            pointsContainer.appendChild(item);
        });
    }
    
    // Navigation controls
    const prevBtn = document.getElementById('slidePrevBtn');
    prevBtn.disabled = currentSlideIndex === 0 && currentLessonIndex === 0;
    
    // Configure Resume Practice button
    const resumeBtn = document.getElementById('slideResumePracticeBtn');
    if (resumeBtn) {
        if (currentLessonIndex !== activePracticeLessonIndex) {
            resumeBtn.style.display = 'flex';
            resumeBtn.innerHTML = `<i class="fas fa-play"></i> Resume Lesson ${activePracticeLessonIndex + 1}`;
            resumeBtn.onclick = () => {
                currentLessonIndex = activePracticeLessonIndex;
                currentSlideIndex = 0;
                showPracticeMode();
            };
        } else {
            resumeBtn.style.display = 'none';
        }
    }
    
    const nextBtn = document.getElementById('slideNextBtn');
    if (currentSlideIndex === lesson.slides.length - 1) {
        const isCurrentCompleted = userProgress[lesson.id] === true || (userProgress[lesson.id] && userProgress[lesson.id].completed === true);
        const hasNext = currentLessonIndex < CURRICULUM.length - 1;
        const nextUnlocked = hasNext && isLessonUnlocked(currentLessonIndex + 1);
        
        if (isCurrentCompleted && nextUnlocked) {
            nextBtn.innerHTML = 'Next Lesson Slides <i class="fas fa-chevron-right"></i>';
            nextBtn.className = 'slide-nav-btn primary-btn';
        } else {
            nextBtn.innerHTML = 'Start Practice <i class="fas fa-arrow-right"></i>';
            nextBtn.className = 'slide-nav-btn primary-btn';
        }
    } else {
        nextBtn.innerHTML = 'Next Slide <i class="fas fa-arrow-right"></i>';
        nextBtn.className = 'slide-nav-btn';
    }
}

function handleSlideNext() {
    const lesson = CURRICULUM[currentLessonIndex];
    if (currentSlideIndex < lesson.slides.length - 1) {
        currentSlideIndex++;
        renderSlide();
    } else {
        const isCurrentCompleted = userProgress[lesson.id] === true || (userProgress[lesson.id] && userProgress[lesson.id].completed === true);
        const hasNext = currentLessonIndex < CURRICULUM.length - 1;
        const nextUnlocked = hasNext && isLessonUnlocked(currentLessonIndex + 1);
        
        if (isCurrentCompleted && nextUnlocked) {
            currentLessonIndex++;
            currentSlideIndex = 0;
            renderSlide();
        } else {
            showPracticeMode();
        }
    }
}

function handleSlidePrev() {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
        renderSlide();
    } else if (currentLessonIndex > 0) {
        currentLessonIndex--;
        currentSlideIndex = CURRICULUM[currentLessonIndex].slides.length - 1;
        renderSlide();
    }
}

// 13. Practice rendering
function parseInstructionsText(text) {
    if (!text) return "";
    return text.replace(/`([^`]+)`/g, (match, word) => {
        const upper = word.toUpperCase().trim();
        const sqlKeywords = [
            "SELECT", "FROM", "WHERE", "ORDER BY", "LIMIT", "GROUP BY", "HAVING", 
            "AND", "OR", "NOT", "DISTINCT", "AS", "JOIN", "INNER JOIN", "LEFT JOIN", 
            "ON", "SUM", "AVG", "COUNT", "MAX", "MIN", "IS NULL", "IS NOT NULL", "LIKE",
            "INSERT", "UPDATE", "DELETE", "INTO", "VALUES", "SET"
        ];
        if (sqlKeywords.includes(upper)) {
            return `<span class="keyword-badge">${word}</span>`;
        } else {
            const escaped = word.replace(/'/g, "\\'");
            return `<span class="copy-pill">${word}<button class="copy-btn" onclick="event.stopPropagation(); copyToClipboard('${escaped}', this)"><i class="far fa-copy"></i></button></span>`;
        }
    });
}

function copyToClipboard(text, btnElement) {
    navigator.clipboard.writeText(text).then(() => {
        const pill = btnElement.closest('.copy-pill');
        if (pill) {
            pill.classList.add('copied');
            const icon = btnElement.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-check';
            }
            setTimeout(() => {
                pill.classList.remove('copied');
                if (icon) {
                    icon.className = 'far fa-copy';
                }
            }, 1000);
        }
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

function returnToSlidesFlow() {
    if (activeSandboxMode) {
        showDashboard();
        return;
    }
    showSlideDeck();
}

function switchWorkspacePane(pane) {
    const tabExercise = document.getElementById('tab_ws_exercise');
    const tabDatabase = document.getElementById('tab_ws_database');
    const paneExercise = document.getElementById('pane_ws_exercise');
    const paneDatabase = document.getElementById('pane_ws_database');
    
    if (pane === 'exercise') {
        tabExercise.classList.add('active');
        tabDatabase.classList.remove('active');
        paneExercise.classList.add('active');
        paneDatabase.classList.remove('active');
    } else if (pane === 'database') {
        tabExercise.classList.remove('active');
        tabDatabase.classList.add('active');
        paneExercise.classList.remove('active');
        paneDatabase.classList.add('active');
        
        renderDatabaseWorkspace();
    }
}

function getActiveTables() {
    const currentLesson = CURRICULUM[currentLessonIndex];
    if (activeSandboxMode) {
        const base = ['purchases', 'players', 'countries', 'teams', 'users', 'items', 'sales_records'];
        customTablesSchema.forEach(ct => {
            if (!base.includes(ct.name)) base.push(ct.name);
        });
        return base;
    }
    if (currentLesson.course === "Dojo_SQL_I") {
        return ['users', 'items', 'sales_records'];
    }
    if (currentLesson.course === "SQL_III") {
        return ['players', 'countries', 'teams'];
    }
    return ['purchases'];
}

function renderDatabaseWorkspace() {
    const tabsBar = document.getElementById('dbTableTabsBar');
    if (!tabsBar) return;
    tabsBar.innerHTML = '';
    
    const tables = getActiveTables();
    if (tables.length === 0) return;
    
    tables.forEach((t, index) => {
        const btn = document.createElement('button');
        btn.className = `db-table-btn ${index === 0 ? 'active' : ''}`;
        btn.innerText = t;
        btn.onclick = () => {
            tabsBar.querySelectorAll('.db-table-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            switchDbTable(t);
        };
        tabsBar.appendChild(btn);
    });
    
    switchDbTable(tables[0]);
}

function switchDbTable(tableName) {
    const gridContent = document.getElementById('dbTableGridContent');
    if (!gridContent) return;
    gridContent.innerHTML = '<div class="db-table-no-data"><i class="fas fa-spinner fa-spin"></i> Loading dataset...</div>';
    
    setTimeout(async () => {
        await initDatabase();
        let data = [];
        try {
            data = await dbQuery(`SELECT * FROM ${tableName}`);
        } catch(err) {
            gridContent.innerHTML = `<div class="db-table-no-data" style="color:#d63031;">Error fetching table data: ${err.message}</div>`;
            return;
        }
        
        renderTableOutput('dbTableGridContent', data);
    }, 80);
}

function updateFooterProgress() {
    if (activeSandboxMode) {
        document.getElementById('footerProgressFill').style.width = '100%';
        document.getElementById('footerProgressText').innerText = 'Sandbox Mode';
        return;
    }
    const lesson = CURRICULUM[currentLessonIndex];
    const courseLessons = CURRICULUM.filter(l => l.course === lesson.course);
    const clearedCount = courseLessons.filter(l => {
        const p = userProgress[l.id];
        return p === true || (p && p.completed === true);
    }).length;
    const totalCount = courseLessons.length;
    const pct = totalCount > 0 ? Math.round((clearedCount / totalCount) * 100) : 0;
    
    document.getElementById('footerProgressFill').style.width = `${pct}%`;
    document.getElementById('footerProgressText').innerText = `${clearedCount} / ${totalCount} Cleared`;
}

function handleResetEditor() {
    const text = activeSandboxMode ? "-- Write custom SQL here\nSELECT * FROM purchases LIMIT 5;\n" : CURRICULUM[currentLessonIndex].editorDefault;
    if (codeEditor) {
        codeEditor.setValue(text);
    }
}

function handleSeeAnswer() {
    if (activeSandboxMode) {
        showToast("Sandbox has no expected solution. Write any query you like!", "info");
        return;
    }
    const lesson = CURRICULUM[currentLessonIndex];
    if (confirm("Would you like to auto-populate the exact query solution?")) {
        if (codeEditor) {
            codeEditor.setValue(lesson.expectedQuery);
        }
    }
}

async function handleWorkspaceSubmit() {
    if (activeSandboxMode) {
        showToast("Sandbox queries run successfully! Sandbox has no audits.", "success");
        return;
    }
    
    const query = codeEditor.getValue().trim();
    if (!query) {
        showToast("Please write a SQL query before submitting.", "warning");
        return;
    }
    
    await handleRunQuery();
}

function showPracticeMode() {
    window.scrollTo(0, 0);
    document.getElementById('slidesView').style.display = 'none';
    document.getElementById('practiceView').style.display = 'grid';
    document.getElementById('toggleViewBtn').innerHTML = '<i class="fas fa-chalkboard-teacher"></i> Lecture Slides';
    
    // Header active profiles & breadcrumbs
    document.getElementById('headerBreadcrumbs').style.display = activeSandboxMode ? 'none' : 'flex';
    document.getElementById('userProfileSection').style.display = 'flex';
    document.getElementById('headerHamburger').style.display = 'block';
    
    // Page-level bottom progress tracker footer
    document.getElementById('masterBottomFooter').style.display = 'flex';
    
    // Disable prev/next footer buttons at course limits
    const prevBtn = document.getElementById('btnFooterPrevLesson');
    const nextBtn = document.getElementById('btnFooterNextLesson');
    if (prevBtn) {
        if (activeSandboxMode || currentLessonIndex === 0) {
            prevBtn.style.opacity = '0.35';
            prevBtn.style.pointerEvents = 'none';
        } else {
            prevBtn.style.opacity = '1';
            prevBtn.style.pointerEvents = 'auto';
        }
    }
    if (nextBtn) {
        if (activeSandboxMode || currentLessonIndex === CURRICULUM.length - 1) {
            nextBtn.style.opacity = '0.35';
            nextBtn.style.pointerEvents = 'none';
        } else {
            nextBtn.style.opacity = '1';
            nextBtn.style.pointerEvents = 'auto';
        }
    }
    
    resetConsolePanels();

    
    // Default workspace pane
    switchWorkspacePane('exercise');
    
    if (activeSandboxMode) {
        setupSandboxWorkspace();
        updateFooterProgress();
        return;
    }
    
    activePracticeLessonIndex = currentLessonIndex;
    localStorage.setItem('sqlquest_active_practice_index', activePracticeLessonIndex);
    
    const lesson = CURRICULUM[currentLessonIndex];
    
    // Breadcrumbs content
    document.getElementById('breadcrumbCourse').innerText = lesson.category;
    document.getElementById('breadcrumbLevel').innerText = lesson.level.split(': ')[1] || lesson.level;
    document.getElementById('breadcrumbLesson').innerText = `${lesson.id}. ${lesson.title}`;
    
    // File tabs naming
    document.getElementById('editorFileTabLabel').innerText = `exercise1.sql`;
    document.getElementById('consoleTabFileLabel1').innerText = `exercise1.sql`;
    document.getElementById('consoleTabFileLabel2').innerText = `exercise1.sql`;
    
    // Render left cards in instruction sidebar
    const container = document.getElementById('instructionsCardContainer');
    container.innerHTML = '';

    // Card 1: Main instructions
    const instCard = document.createElement('div');
    instCard.className = 'instruction-card';
    instCard.innerHTML = `
        <div class="instruction-card-header">
            <i class="far fa-file-code"></i> progate/exercise1.sql
        </div>
        <div class="instruction-card-body">
            <p>${parseInstructionsText(lesson.instructions)}</p>
            <button class="card-in-slides-btn" onclick="returnToSlidesFlow()">
                <i class="fas fa-chevron-left"></i> Return to Slides
            </button>
        </div>
    `;
    container.appendChild(instCard);

    // Card 2: Checklist Goals
    const goalCard = document.createElement('div');
    goalCard.className = 'instruction-card';
    goalCard.innerHTML = `
        <div class="instruction-card-header">
            <i class="fas fa-check-circle" style="color: #2ecc71;"></i> Checklist Goals
        </div>
        <div class="instruction-card-body">
            <div class="goal-list" id="goalList"></div>
        </div>
    `;
    container.appendChild(goalCard);

    const goalList = goalCard.querySelector('#goalList');
    const isLessonCompleted = userProgress[lesson.id] === true || (userProgress[lesson.id] && userProgress[lesson.id].completed === true);
    const savedQuery = (userProgress[lesson.id] && typeof userProgress[lesson.id] === 'object' && userProgress[lesson.id].query) ? userProgress[lesson.id].query : "";

    lesson.goals.forEach((goal, i) => {
        const item = document.createElement('div');
        item.className = `goal-item ${isLessonCompleted ? 'completed' : ''}`;
        item.id = `goalItem_${i}`;
        item.innerHTML = `
            <div class="goal-checkbox" id="goalCheck_${i}"><i class="fas fa-check"></i></div>
            <div class="goal-text">${parseInstructionsText(goal)}</div>
        `;
        goalList.appendChild(item);
    });

    // Card 3: Hints Card (only if lesson has hints)
    if (lesson.hints) {
        const hintCard = document.createElement('div');
        hintCard.className = 'instruction-card';
        hintCard.innerHTML = `
            <div class="instruction-card-header" style="background: #fffcf4; border-bottom-color: #f9ebd1; cursor: pointer;" onclick="toggleHint()">
                <i class="fas fa-lightbulb" style="color: #d97706;"></i> <span id="hintTriggerText">View Hint</span>
            </div>
            <div class="instruction-card-body hint-box" id="hintContent" style="display: none; margin-top: 0; border: none; background: transparent;">
                ${parseInstructionsText(lesson.hints)}
            </div>
        `;
        container.appendChild(hintCard);
    }
    
    if (isLessonCompleted && savedQuery) {
        initEditor(savedQuery);
        // Auto-run solved query
        setTimeout(() => {
            handleRunQuery();
        }, 150);
    } else {
        initEditor(lesson.editorDefault);
    }
    updateFooterProgress();
}

function initEditor(defaultText) {
    if (codeEditor) {
        codeEditor.setValue(defaultText);
    } else {
        setTimeout(() => {
            const textarea = document.getElementById('sqlCodearea');
            codeEditor = CodeMirror.fromTextArea(textarea, {
                mode: 'text/x-sql',
                theme: 'dracula',
                lineNumbers: true,
                styleActiveLine: true,
                matchBrackets: true,
                autoCloseBrackets: true,
                extraKeys: {
                    "Ctrl-Space": "autocomplete",
                    "Shift-Alt-F": formatActiveSQL,
                    "Ctrl-Shift-F": formatActiveSQL
                }
            });
            codeEditor.setValue(defaultText);
        }, 50);
    }
}

function toggleHint() {
    const content = document.getElementById('hintContent');
    const triggerText = document.getElementById('hintTriggerText');
    if (!content) return;
    
    if (content.style.display === 'none' || content.style.display === '') {
        content.style.display = 'block';
        if (triggerText) triggerText.innerText = 'Hide Hint';
    } else {
        content.style.display = 'none';
        if (triggerText) triggerText.innerText = 'View Hint';
    }
}

function isLessonUnlocked(targetIndex) {
    if (activeSandboxMode || unlockAllLessons) return true;
    if (targetIndex <= currentLessonIndex) return true; // always allow going back
    
    // To go forward, all intermediate challenges must be completed
    for (let i = 0; i < targetIndex; i++) {
        const progress = userProgress[CURRICULUM[i].id];
        const isCompleted = progress === true || (progress && progress.completed === true);
        if (!isCompleted) {
            return false;
        }
    }
    return true;
}

function toggleBreadcrumbsDropdown(event) {
    event.stopPropagation();
    const dropdown = document.getElementById('breadcrumbLessonsDropdown');
    if (!dropdown) return;
    
    const isVisible = dropdown.style.display === 'block';
    if (isVisible) {
        dropdown.style.display = 'none';
    } else {
        dropdown.style.display = 'block';
        renderBreadcrumbsDropdown();
    }
}

function renderBreadcrumbsDropdown() {
    const dropdown = document.getElementById('breadcrumbLessonsDropdown');
    if (!dropdown) return;
    dropdown.innerHTML = '';
    
    if (activeSandboxMode) {
        dropdown.innerHTML = '<div style="padding:1.25rem; text-align:center; color:#7f8c8d; font-size:0.8rem;">Sandbox playground contains no sequential course challenges.</div>';
        return;
    }
    
    const lesson = CURRICULUM[currentLessonIndex];
    const courseLessons = CURRICULUM.filter(l => l.course === lesson.course);
    
    courseLessons.forEach(l => {
        const isCompleted = userProgress[l.id] === true || (userProgress[l.id] && userProgress[l.id].completed === true);
        const isActive = l.id === lesson.id;
        const targetIndex = CURRICULUM.findIndex(curr => curr.id === l.id);
        const unlocked = isLessonUnlocked(targetIndex);
        
        const item = document.createElement('div');
        item.className = `breadcrumb-dropdown-item ${isActive ? 'active' : ''} ${unlocked ? '' : 'locked'}`;
        
        if (unlocked) {
            item.onclick = (e) => {
                e.stopPropagation();
                dropdown.style.display = 'none';
                selectLessonFromBreadcrumb(l.id);
            };
        } else {
            item.onclick = (e) => {
                e.stopPropagation();
                showAlertModal("Challenge Locked", "This challenge is locked! Please complete the current and all intermediate challenges first.", "warning");
            };
        }
        
        item.innerHTML = `
            <span>${l.id}. ${l.title}</span>
            <span>${isActive ? '<i class="fas fa-play" style="color:var(--accent-blue);"></i>' : (unlocked ? (isCompleted ? '<i class="fas fa-check-circle completed"></i>' : '<i class="far fa-circle uncompleted"></i>') : '<i class="fas fa-lock" style="color:rgba(255,255,255,0.25);"></i>')}</span>
        `;
        dropdown.appendChild(item);
    });
}

function selectLessonFromBreadcrumb(lessonId) {
    const index = CURRICULUM.findIndex(l => l.id === lessonId);
    if (index === -1) return;
    
    if (!isLessonUnlocked(index)) {
        showAlertModal("Challenge Locked", "This challenge is locked! Please complete the current and all intermediate challenges first.", "warning");
        return;
    }
    
    currentLessonIndex = index;
    currentSlideIndex = 0;
    
    // Switch to practice directly
    showPracticeMode();
}

function goToPrevLessonFlow() {
    if (activeSandboxMode) return;
    if (currentLessonIndex > 0) {
        const prevLesson = CURRICULUM[currentLessonIndex - 1];
        if (prevLesson.course !== CURRICULUM[currentLessonIndex].course) {
            showToast("Heading back to course: " + prevLesson.category, "info");
        }
        currentLessonIndex--;
        currentSlideIndex = 0;
        showPracticeMode();
    } else {
        showToast("This is the first challenge of SQLQuest!", "info");
    }
}

function goToNextLessonFlow() {
    if (activeSandboxMode) return;
    if (currentLessonIndex < CURRICULUM.length - 1) {
        const nextIndex = currentLessonIndex + 1;
        if (!isLessonUnlocked(nextIndex)) {
            showAlertModal("Challenge Locked", "This challenge is locked! Please complete the current and all intermediate challenges first.", "warning");
            return;
        }
        const nextLesson = CURRICULUM[nextIndex];
        if (nextLesson.course !== CURRICULUM[currentLessonIndex].course) {
            showToast("Congratulations! Moving to: " + nextLesson.category, "success");
        }
        currentLessonIndex = nextIndex;
        currentSlideIndex = 0;
        showPracticeMode();
    } else {
        showToast("This is the graduation challenge of SQLQuest!", "info");
    }
}

// Window outside click listener to close dropdown
window.addEventListener('click', () => {
    const dropdown = document.getElementById('breadcrumbLessonsDropdown');
    if (dropdown) dropdown.style.display = 'none';
});

// Global scope registration
window.switchWorkspacePane = switchWorkspacePane;
window.switchDbTable = switchDbTable;
window.handleResetEditor = handleResetEditor;
window.handleSeeAnswer = handleSeeAnswer;
window.handleWorkspaceSubmit = handleWorkspaceSubmit;
window.returnToSlidesFlow = returnToSlidesFlow;
window.copyToClipboard = copyToClipboard;
window.toggleHint = toggleHint;
window.toggleBreadcrumbsDropdown = toggleBreadcrumbsDropdown;
window.goToPrevLessonFlow = goToPrevLessonFlow;
window.goToNextLessonFlow = goToNextLessonFlow;


// 14. Theme Toggle Switching
function initTheme() {
    const savedTheme = localStorage.getItem('sqlquest_theme') || 'light';
    setTheme(savedTheme);
    
    document.getElementById('themeSwitchBtn').onclick = () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        setTheme(next);
    };
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sqlquest_theme', theme);
    
    const btn = document.getElementById('themeSwitchBtn');
    if (theme === 'dark') {
        btn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        btn.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

// 15. Dynamic Schema Sidebar rendering
function renderSchemaExplorer() {
    const list = document.getElementById('schemaList');
    if (!list) return;
    list.innerHTML = '';
    
    const currentLesson = CURRICULUM[currentLessonIndex];
    let tables = [];
    
    if (currentLesson.course === "Dojo_SQL_I" || activeSandboxMode) {
        tables.push(
            {
                name: 'users',
                columns: [
                    { name: 'id', type: 'INT (Primary Key)' },
                    { name: 'name', type: 'VARCHAR' },
                    { name: 'email', type: 'VARCHAR' },
                    { name: 'age', type: 'INT' },
                    { name: 'gender', type: 'VARCHAR' },
                    { name: 'country', type: 'VARCHAR' },
                    { name: 'joined_date', type: 'DATE' }
                ]
            },
            {
                name: 'items',
                columns: [
                    { name: 'id', type: 'INT (Primary Key)' },
                    { name: 'name', type: 'VARCHAR' },
                    { name: 'price', type: 'INT' },
                    { name: 'gender', type: 'VARCHAR' }
                ]
            },
            {
                name: 'sales_records',
                columns: [
                    { name: 'id', type: 'INT (Primary Key)' },
                    { name: 'item_id', type: 'INT (Foreign Key)' },
                    { name: 'purchased_at', type: 'DATE' }
                ]
            }
        );
    }
    
    if (currentLesson.course === "SQL_III" || activeSandboxMode) {
        tables.push(
            {
                name: 'players',
                columns: [
                    { name: 'id', type: 'INT (Primary Key)' },
                    { name: 'name', type: 'VARCHAR' },
                    { name: 'height', type: 'INT' },
                    { name: 'weight', type: 'INT' },
                    { name: 'country_id', type: 'INT (Foreign Key)' },
                    { name: 'team_id', type: 'INT (Foreign Key)' }
                ]
            },
            {
                name: 'countries',
                columns: [
                    { name: 'id', type: 'INT (Primary Key)' },
                    { name: 'name', type: 'VARCHAR' }
                ]
            },
            {
                name: 'teams',
                columns: [
                    { name: 'id', type: 'INT (Primary Key)' },
                    { name: 'name', type: 'VARCHAR' }
                ]
            }
        );
    } 
    
    // Always include purchases for SQL I, II, IV, and for Sandbox
    if ((currentLesson.course !== "SQL_III" && currentLesson.course !== "Dojo_SQL_I") || activeSandboxMode) {
        tables.unshift({
            name: 'purchases',
            columns: [
                { name: 'id', type: 'INT (Primary Key)' },
                { name: 'name', type: 'VARCHAR' },
                { name: 'price', type: 'INT' },
                { name: 'category', type: 'VARCHAR' },
                { name: 'purchased_at', type: 'DATE' },
                { name: 'character_name', type: 'VARCHAR' }
            ]
        });
    }

    // Dynamically inject custom copy-pasted analytical tables
    if (activeSandboxMode && customTablesSchema.length > 0) {
        customTablesSchema.forEach(ct => {
            tables.push(ct);
        });
    }
    
    tables.forEach(t => {
        const card = document.createElement('div');
        card.className = 'schema-table-card';
        
        const header = document.createElement('div');
        header.className = 'schema-table-header';
        header.innerHTML = `
            <span class="schema-table-name"><i class="fas fa-table"></i> ${t.name}</span>
            <i class="fas fa-chevron-down"></i>
        `;
        
        const colsContainer = document.createElement('div');
        colsContainer.className = 'schema-table-columns';
        
        t.columns.forEach(c => {
            const row = document.createElement('div');
            row.className = 'schema-column-row';
            row.innerHTML = `
                <span class="schema-column-name">${c.name}</span>
                <span class="schema-column-type">${c.type}</span>
            `;
            colsContainer.appendChild(row);
        });
        
        const previewBtn = document.createElement('button');
        previewBtn.className = 'preview-table-btn';
        previewBtn.innerText = 'Preview Data';
        previewBtn.onclick = (e) => {
            e.stopPropagation();
            previewTable(t.name);
        };
        colsContainer.appendChild(previewBtn);
        
        header.onclick = () => {
            colsContainer.classList.toggle('show');
            header.querySelector('.fa-chevron-down').classList.toggle('fa-chevron-up');
        };
        
        card.appendChild(header);
        card.appendChild(colsContainer);
        list.appendChild(card);
    });
}

async function previewTable(tableName) {
    const modal = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    await initDatabase();
    let data = [];
    try {
        data = await dbQuery(`SELECT * FROM ${tableName} LIMIT 10`);
    } catch(e) {
        console.error(e);
    }
    
    modalTitle.innerHTML = `<i class="fas fa-database"></i> Table Preview: ${tableName}`;
    
    if (data.length === 0) {
        modalBody.innerHTML = '<div class="no-data-msg">No records found.</div>';
    } else {
        const keys = Object.keys(data[0]);
        let html = '<div class="output-table-container"><table class="output-table"><thead><tr>';
        keys.forEach(k => { html += `<th>${k}</th>`; });
        html += '</tr></thead><tbody>';
        
        data.forEach(row => {
            html += '<tr>';
            keys.forEach(k => {
                let val = row[k];
                if (val === null || val === undefined) val = '<span style="color:red">NULL</span>';
                html += `<td>${val}</td>`;
            });
            html += '</tr>';
        });
        
        html += '</tbody></table></div>';
        modalBody.innerHTML = html;
    }
    
    modal.classList.add('show');
}

function stripComments(query) {
    if (!query) return '';
    return query.replace(/\/\*[\s\S]*?\*\//g, '').replace(/--.*$/gm, '');
}

function showToast(message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `custom-toast ${type}`;
    
    const iconMap = {
        success: 'fa-circle-check',
        warning: 'fa-triangle-exclamation',
        error: 'fa-circle-xmark',
        info: 'fa-circle-info'
    };
    
    const icon = iconMap[type] || 'fa-circle-info';
    toast.innerHTML = `
        <i class="fas ${icon} toast-icon"></i>
        <div class="toast-message">${message}</div>
        <button class="toast-close-btn" onclick="this.parentElement.classList.add('hide'); setTimeout(() => this.parentElement.remove(), 400);"><i class="fas fa-times"></i></button>
    `;
    
    container.appendChild(toast);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 400);
        }
    }, 4000);
}

function showAlertModal(title, message, type = 'info') {
    const modal = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalTitle || !modalBody) return;
    
    const iconMap = {
        success: 'fa-trophy',
        warning: 'fa-lock',
        error: 'fa-shield-halved',
        info: 'fa-circle-info'
    };
    
    const colorMap = {
        success: '#00b894',
        warning: '#e67e22',
        error: '#d63031',
        info: '#0984e3'
    };
    
    const icon = iconMap[type] || 'fa-circle-info';
    const color = colorMap[type] || '#0984e3';
    
    modalTitle.innerHTML = `<i class="fas ${icon}" style="color: ${color}; margin-right: 0.5rem;"></i> ${title}`;
    
    modalBody.innerHTML = `
        <div style="padding: 1.5rem 1rem; text-align: center; display: flex; flex-direction: column; align-items: center;">
            <div style="font-size: 3.5rem; color: ${color}; margin-bottom: 1.2rem; filter: drop-shadow(0 4px 10px rgba(0,0,0,0.1));">
                <i class="fas ${icon}"></i>
            </div>
            <div style="font-size: 0.95rem; line-height: 1.6; color: var(--text-primary); margin-bottom: 1.5rem; text-align: center;">
                ${message}
            </div>
            <button class="grad-btn" onclick="closeModal()" style="background: ${color}; color: #fff; width: 100%; border: none; padding: 0.65rem; border-radius: 6px; font-weight: 600; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 10px rgba(0,0,0,0.15);">
                Continue
            </button>
        </div>
    `;
    
    modal.classList.add('show');
}

function showContactModal() {
    showAlertModal(
        "SQLQuest Support & Feedback",
        `Need help or have suggestions? We would love to hear from you!
         <br><br>
         Drop our Antigravity Engineering and Pedagogy team a line at:
         <br>
         <code style="background: var(--bg-tertiary); padding: 0.25rem 0.5rem; border-radius: 4px; display: inline-block; margin-top: 0.5rem; border: 1px solid var(--border-color); font-weight: bold; color: var(--accent-blue);">support@sqlquest.local</code>
         <br><br>
         We generally respond to all learning feedback within 24 hours! ⚡`,
        "info"
    );
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('show');
}

// 16. Console comparison views
function switchConsoleTab(tabName) {
    const tabs = ['output', 'expected', 'console', 'explainer'];
    tabs.forEach(t => {
        const tabEl = document.getElementById(`tab_${t}`);
        const paneEl = document.getElementById(`pane_${t}`);
        if (tabEl) tabEl.classList.remove('active');
        if (paneEl) paneEl.classList.remove('active');
    });
    
    const targetTab = document.getElementById(`tab_${tabName}`);
    const targetPane = document.getElementById(`pane_${tabName}`);
    if (targetTab) targetTab.classList.add('active');
    if (targetPane) targetPane.classList.add('active');
}

function resetConsolePanels() {
    switchConsoleTab('output');
    
    document.getElementById('pane_output').innerHTML = `
        <div class="no-data-msg">
            <i class="fas fa-play-circle"></i>
            <span>Execute your query to inspect the output.</span>
        </div>
    `;
    
    document.getElementById('pane_expected').innerHTML = `
        <div class="no-data-msg">
            <i class="fas fa-eye"></i>
            <span>Your target output will show here for comparison.</span>
        </div>
    `;
    
    document.getElementById('pane_console').innerHTML = `
        <div class="console-msg info">
            <i class="fas fa-terminal"></i> Database ready. Awaiting query compilation...
        </div>
    `;

    const explainerPane = document.getElementById('pane_explainer');
    if (explainerPane) {
        explainerPane.innerHTML = `
            <div class="explainer-content-wrapper" style="padding: 1rem; display: flex; flex-direction: column; gap: 1.25rem;">
                <div class="execution-plan-visualizer">
                    <div class="explainer-section-title" style="font-size: 0.72rem; text-transform: uppercase; color: #7f8c8d; letter-spacing: 0.5px; margin-bottom: 0.6rem; font-weight: 700;">
                        <i class="fas fa-route" style="color: #3498db; margin-right: 0.35rem;"></i> Logical SQL Execution Order
                    </div>
                    <div class="execution-pipeline-container" id="executionPipelineContainer" style="display: flex; gap: 0.4rem; align-items: center; flex-wrap: wrap; background: rgba(0,0,0,0.02); padding: 0.75rem; border-radius: 6px; border: 1px solid rgba(0,0,0,0.05);">
                        <div style="font-size: 0.76rem; color: #7f8c8d; font-style: italic;">Awaiting query execution...</div>
                    </div>
                </div>
                <div class="query-intent-translator">
                    <div class="explainer-section-title" style="font-size: 0.72rem; text-transform: uppercase; color: #7f8c8d; letter-spacing: 0.5px; margin-bottom: 0.6rem; font-weight: 700;">
                        <i class="fas fa-language" style="color: #e67e22; margin-right: 0.35rem;"></i> Plain English Breakdown
                    </div>
                    <div class="query-translation-list" id="queryTranslationList" style="display: flex; flex-direction: column; gap: 0.5rem; background: rgba(0,0,0,0.02); padding: 0.75rem; border-radius: 6px; border: 1px solid rgba(0,0,0,0.05);">
                        <div style="font-size: 0.76rem; color: #7f8c8d; font-style: italic;">Awaiting query execution...</div>
                    </div>
                </div>
            </div>
        `;
    }
}

// 17. SQL compilation and output comparisons (supporting SELECT and WRITE queries!)
async function handleRunQuery() {
    const query = codeEditor.getValue().trim();
    if (!query) {
        showToast("Please write a SQL query before running.", "warning");
        return;
    }
    
    document.getElementById('pane_output').innerHTML = '';
    document.getElementById('pane_expected').innerHTML = '';
    document.getElementById('pane_console').innerHTML = '';
    
    // Reward XP for running/compiling a query!
    awardXp(10, "Query Executed 🚀");
    
    // Sandbox play
    if (activeSandboxMode) {
        await runSandboxQuery(query);
        return;
    }
    
    // Update the visual execution plan and query explainer panel
    updateExecutionPlanAndExplainer(query);
    
    const lesson = CURRICULUM[currentLessonIndex];
    const isWriteQuery = query.toLowerCase().includes('insert') || query.toLowerCase().includes('update') || query.toLowerCase().includes('delete');
    
    if (isWriteQuery) {
        // --- VALIDATE WRITE OPERATIONS (INSERT, UPDATE, DELETE) ---
        
        // 1. Execute expected write query on baseline db state A
        await initDatabase();
        let expectedErr = null;
        try {
            await dbQuery(lesson.expectedQuery);
        } catch(e) {
            expectedErr = e.message;
        }
        
        // Fetch target post-write table snapshot
        let expectedTableSnapshot = [];
        try {
            expectedTableSnapshot = await dbQuery("SELECT * FROM purchases");
        } catch(e){}
        
        // 2. Execute user's write query on fresh db state B
        await initDatabase();
        let userErr = null;
        try {
            await dbQuery(query);
        } catch(e) {
            userErr = e.message;
        }
        
        // Fetch user's post-write table snapshot
        let userTableSnapshot = [];
        try {
            userTableSnapshot = await dbQuery("SELECT * FROM purchases");
        } catch(e){}
        
        // Render comparison snapshots side-by-side
        renderTableOutput('pane_expected', expectedTableSnapshot);
        
        if (userErr) {
            const errDetails = getDescriptiveError(query, userErr);
            document.getElementById('pane_output').innerHTML = `
                <div class="descriptive-error-card">
                    <div class="descriptive-error-header">
                        <i class="fas fa-exclamation-circle"></i> ${errDetails.title}
                    </div>
                    <div class="descriptive-error-body">
                        ${errDetails.advice}
                    </div>
                </div>
            `;
            document.getElementById('pane_console').innerHTML = `
                <div class="console-msg error">
                    <i class="fas fa-times-circle"></i> ${errDetails.title}: Check details in 'Your Result'.
                </div>
            `;
            switchConsoleTab('output');
            return;
        }
        
        renderTableOutput('pane_output', userTableSnapshot);
        
        // Validate snapshots structures deeply!
        const validation = validateResults(query, userTableSnapshot, expectedTableSnapshot, lesson);
        handleValidationResults(validation, query);
        
    } else {
        // --- VALIDATE SELECT QUERIES ---
        
        // 1. Run expected query to get baseline
        await initDatabase();
        let expectedResult = [];
        try {
            expectedResult = await dbQuery(lesson.expectedQuery);
        } catch(err) {
            console.error(err);
        }
        
        // 2. Run user query
        await initDatabase();
        let userResult = [];
        let userErr = null;
        try {
            userResult = await dbQuery(query);
        } catch(err) {
            userErr = err.message;
        }
        
        renderTableOutput('pane_expected', expectedResult);
        
        if (userErr) {
            const errDetails = getDescriptiveError(query, userErr);
            document.getElementById('pane_output').innerHTML = `
                <div class="descriptive-error-card">
                    <div class="descriptive-error-header">
                        <i class="fas fa-exclamation-circle"></i> ${errDetails.title}
                    </div>
                    <div class="descriptive-error-body">
                        ${errDetails.advice}
                    </div>
                </div>
            `;
            document.getElementById('pane_console').innerHTML = `
                <div class="console-msg error">
                    <i class="fas fa-times-circle"></i> ${errDetails.title}: Check details in 'Your Result'.
                </div>
            `;
            switchConsoleTab('output');
            return;
        }
        
        renderTableOutput('pane_output', userResult);
        
        // 3. Verify
        const validation = validateResults(query, userResult, expectedResult, lesson);
        handleValidationResults(validation, query);
    }
}

function handleValidationResults(validation, query = "") {
    const lesson = CURRICULUM[currentLessonIndex];
    if (validation.passed) {
        // Mark checked goals
        lesson.goals.forEach((_, i) => {
            document.getElementById(`goalItem_${i}`).classList.add('completed');
        });
        
        playSuccessChime();
        saveProgress(lesson.id, true, query);
        
        document.getElementById('pane_console').innerHTML = `
            <div class="success-banner">
                <div class="success-badge"><i class="fas fa-check"></i></div>
                <div class="success-title">Query Correct!</div>
                <div class="success-subtitle">Outstanding work! You successfully retrieved the expected values and completed all requirements.</div>
                <div class="terminal-completed-code-wrapper" style="margin: 1rem 0; width: 100%; text-align: left;">
                    <div style="font-size: 0.72rem; text-transform: uppercase; color: #7f8c8d; letter-spacing: 0.5px; margin-bottom: 0.35rem; font-weight: 700; display: flex; align-items: center; gap: 0.3rem;">
                        <i class="fas fa-terminal"></i> Executed Query Solution
                    </div>
                    <pre class="code-syntax" style="background: #1e1e24; border: 1px solid rgba(255,255,255,0.08); border-radius: 4px; padding: 0.75rem; font-family: var(--font-mono); font-size: 0.78rem; color: #2ecc71; margin: 0; white-space: pre-wrap; overflow-x: auto; box-shadow: inset 0 1px 3px rgba(0,0,0,0.2);">${query || lesson.expectedQuery}</pre>
                </div>
                <button class="success-action-btn" onclick="nextLessonFlow()">
                    ${currentLessonIndex === CURRICULUM.length - 1 ? 'Finish Course <i class="fas fa-graduation-cap"></i>' : 'Next Challenge <i class="fas fa-arrow-right"></i>'}
                </button>
            </div>
        `;
        
        if (typeof confetti === 'function') {
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        }
    } else {
        document.getElementById('pane_console').innerHTML = `
            <div class="console-msg error">
                <i class="fas fa-times-circle"></i> Verification Failed:<br>
                ${validation.reason}
            </div>
        `;
    }
    
    switchConsoleTab(validation.passed ? 'console' : 'output');
}

function playSuccessChime() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
        gain1.gain.setValueAtTime(0.1, ctx.currentTime);
        gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(880.00, ctx.currentTime + 0.15); // A5
        gain2.gain.setValueAtTime(0.1, ctx.currentTime + 0.15);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        
        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.5);
        osc2.stop(ctx.currentTime + 0.7);
    } catch(e) {}
}

function validateResults(query, userResult, expectedResult, lesson) {
    // Strip comments first to prevent false matches inside comments
    const queryWithoutComments = stripComments(query);
    
    // Strip string literals to prevent false positives in SQL keyword checking (Step 2)
    const strippedQuery = queryWithoutComments.replace(/'[^']*'/g, "''");
    
    // 1. Enforce semicolon termination
    if (!queryWithoutComments.trim().endsWith(';')) {
        return { passed: false, reason: "Strict Syntax Rule: Your SQL query must terminate with a semicolon (<code>;</code>)." };
    }
    
    // 2. Enforce UPPERCASE for SQL keywords & commands
    const lowercaseKeywords = [
        "select", "from", "where", "and", "or", "not", "like", "order", "by", 
        "desc", "asc", "limit", "group", "having", "distinct", "join", "left", 
        "inner", "on", "as", "insert", "update", "delete", "into", "values", "set", "sum", "avg", "count", "max", "min",
        "is", "null"
    ];
    const words = strippedQuery.toLowerCase().split(/[\s,;\(\)\*]+/).filter(w => w.trim() !== '');
    for (let qw of words) {
        if (lowercaseKeywords.includes(qw)) {
            // Find if the exact lowercase keyword exists in strippedQuery (case-sensitive)
            const lowercaseMatchRegex = new RegExp(`\\b${qw}\\b`);
            if (lowercaseMatchRegex.test(strippedQuery)) {
                const matches = strippedQuery.match(new RegExp(`\\b${qw}\\b`, 'g'));
                if (matches && matches.some(m => m === qw)) {
                    return { passed: false, reason: `Strict Syntax Rule: The SQL keyword <strong>${qw.toUpperCase()}</strong> must be written strictly in UPPERCASE. You wrote <strong>"${qw}"</strong>.` };
                }
            }
        }
    }
    
    // 3. Enforce lesson keywords case-sensitively (Keywords in UPPERCASE, Identifiers/Literals in lowercase)
    if (lesson.keywords && lesson.keywords.length > 0) {
        const sqlKeywordsList = [
            "SELECT", "FROM", "WHERE", "ORDER BY", "ORDER", "BY", "LIMIT", "GROUP BY", "GROUP", "HAVING", 
            "AND", "OR", "NOT", "DISTINCT", "AS", "JOIN", "INNER JOIN", "INNER", "LEFT JOIN", "LEFT", 
            "ON", "SUM", "AVG", "COUNT", "MAX", "MIN", "LIKE", "IS", "NULL",
            "INSERT", "UPDATE", "DELETE", "INTO", "VALUES", "SET", "DESC", "ASC"
        ];
        for (let kw of lesson.keywords) {
            const upperKw = kw.toUpperCase();
            if (sqlKeywordsList.includes(upperKw)) {
                // Enforce uppercase keyword presence
                const keywordRegex = new RegExp(`\\b${upperKw}\\b`);
                if (!keywordRegex.test(queryWithoutComments)) {
                    return { passed: false, reason: `Your query is missing the required SQL keyword: <strong>${upperKw}</strong> written strictly in UPPERCASE.` };
                }
            } else {
                // Enforce lowercase identifier/literal presence
                const idRegex = new RegExp(`\\b${kw.toLowerCase()}\\b`);
                if (!idRegex.test(queryWithoutComments)) {
                    return { passed: false, reason: `Your query is missing the required table/column reference: <strong>${kw.toLowerCase()}</strong> written strictly in lowercase.` };
                }
            }
        }
    }
    
    // 4. Verify Row count
    if (userResult.length !== expectedResult.length) {
        return { passed: false, reason: `Row count mismatch. Expected <strong>${expectedResult.length}</strong> rows, but your query returned <strong>${userResult.length}</strong>.` };
    }
    
    // 5. Verify Column Header exact case-sensitive matches
    if (expectedResult.length > 0 && userResult.length > 0) {
        const expectedCols = Object.keys(expectedResult[0]);
        const userCols = Object.keys(userResult[0]);
        
        if (expectedCols.length !== userCols.length) {
            return { passed: false, reason: `Columns count mismatch. Expected <strong>${expectedCols.length}</strong> columns (${expectedCols.join(', ')}), but your query returned <strong>${userCols.length}</strong>.` };
        }
        
        for (let i = 0; i < expectedCols.length; i++) {
            if (expectedCols[i] !== userCols[i]) {
                return { passed: false, reason: `Column header name case mismatch at position ${i+1}. Expected column name exactly in lowercase: <strong>${expectedCols[i]}</strong>, but got: <strong>${userCols[i]}</strong>.` };
            }
        }
        
        // 6. Verify Cell Data values case-sensitively
        for (let r = 0; r < expectedResult.length; r++) {
            const expRow = expectedResult[r];
            const userRow = userResult[r];
            
            for (let c = 0; c < expectedCols.length; c++) {
                const colKeyExp = expectedCols[c];
                const colKeyUser = userCols[c];
                
                const vExp = expRow[colKeyExp];
                const vUser = userRow[colKeyUser];
                
                if (vExp !== vUser) {
                    return { passed: false, reason: `Row data mismatch at Row <strong>${r+1}</strong>, Column <strong>${colKeyExp}</strong>.<br>Expected value <strong>${vExp}</strong> but got <strong>${vUser}</strong>.` };
                }
            }
        }
    }
    
    return { passed: true };
}


function renderTableOutput(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    
    if (!data || data.length === 0) {
        container.innerHTML = `
            <div class="no-data-msg-pro" style="color:#7f8c8d;">
                <i class="fas fa-info-circle"></i>
                <span>Empty set (no rows returned).</span>
            </div>
        `;
        return;
    }
    
    const keys = Object.keys(data[0]);
    let html = '<table class="pro-table"><thead><tr>';
    keys.forEach(k => { html += `<th>${k}</th>`; });
    html += '</tr></thead><tbody>';
    
    data.forEach(row => {
        html += '<tr>';
        keys.forEach(k => {
            let val = row[k];
            if (val === null || val === undefined) val = '<span style="color:#d63031; font-style:italic;">NULL</span>';
            html += `<td>${val}</td>`;
        });
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    container.innerHTML = html;
}


// 18. Handle progression
function nextLessonFlow() {
    if (currentLessonIndex === CURRICULUM.length - 1) {
        showGraduationModal();
    } else {
        const nextLesson = CURRICULUM[currentLessonIndex + 1];
        
        if (nextLesson.course !== CURRICULUM[currentLessonIndex].course) {
            showAlertModal(
                "Course Completed! 🎉",
                "Congratulations! You completed this course. Returning to the dashboard to select the next level!",
                "success"
            );
            showDashboard();
        } else {
            selectLesson(currentLessonIndex + 1);
        }
    }
}

function selectLesson(index) {
    if (index < 0 || index >= CURRICULUM.length) return;
    currentLessonIndex = index;
    currentSlideIndex = 0;
    
    showSlideDeck();
}

function showGraduationModal() {
    const modal = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.innerHTML = `<i class="fas fa-graduation-cap"></i> Course Complete!`;
    modalBody.innerHTML = `
        <div class="grad-badge"><i class="fas fa-trophy"></i></div>
        <div class="grad-title">SQLQuest Graduate!</div>
        <div class="grad-text">
            Outstanding! You have completed all 46 interactive database challenges across SQL I, II, III, IV, and Dojo, and mastered SELECT, WHERE filters, GROUP BY aggregations, HAVING, subqueries, table JOINs, and write operations (INSERT, UPDATE, DELETE). You are officially ready to write real-world SQL!
        </div>
        <button class="grad-btn" onclick="closeModal(); showDashboard();">Back to Dashboard</button>
    `;
    
    modal.classList.add('show');
    
    if (typeof confetti === 'function') {
        let duration = 6 * 1000;
        let animationEnd = Date.now() + duration;
        let defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

        function randomInRange(min, max) {
          return Math.random() * (max - min) + min;
        }

        let interval = setInterval(function() {
          let timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          let particleCount = 50 * (timeLeft / duration);
          confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
          confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    }
}

// 19. Sandbox Playground Mode
function setupSandboxWorkspace() {
    const container = document.getElementById('instructionsCardContainer');
    if (!container) return;
    container.innerHTML = '';

    // Card 1: Sandbox Main Description
    const instCard = document.createElement('div');
    instCard.className = 'instruction-card';
    instCard.innerHTML = `
        <div class="instruction-card-header">
            <i class="far fa-file-code"></i> progate/sandbox.sql
        </div>
        <div class="instruction-card-body">
            <p>Welcome to the SQL Sandbox Playground! You have full access to a blank scratchboard. Feel free to execute query filters, insert records, or audit database structures completely locally.</p>
            <button class="card-in-slides-btn" onclick="returnToSlidesFlow()">
                <i class="fas fa-chevron-left"></i> Return to Slides
            </button>
        </div>
    `;
    container.appendChild(instCard);

    // Card 2: Sandbox Goals Info
    const goalCard = document.createElement('div');
    goalCard.className = 'instruction-card';
    goalCard.innerHTML = `
        <div class="instruction-card-header">
            <i class="fas fa-info-circle" style="color: #3498db;"></i> Sandbox Instructions
        </div>
        <div class="instruction-card-body">
            <div class="goal-list">
                <div class="goal-item">
                    <div class="goal-checkbox" style="background: #3498db; border-color: #3498db;"><i class="fas fa-info"></i></div>
                    <div class="goal-text">Sandbox mode contains active tables: <strong>purchases</strong>, <strong>players</strong>, <strong>countries</strong>, <strong>teams</strong>, <strong>users</strong>, <strong>items</strong>, and <strong>sales_records</strong>.</div>
                </div>
                <div class="goal-item" style="margin-top:0.75rem;">
                    <div class="goal-checkbox" style="background: #3498db; border-color: #3498db;"><i class="fas fa-info"></i></div>
                    <div class="goal-text">You can run standard SELECT, aggregates, or JOIN queries at any time.</div>
                </div>
            </div>
        </div>
    `;
    container.appendChild(goalCard);

    // Card 3: Custom Spreadsheet Importer Card
    const importCard = document.createElement('div');
    importCard.className = 'instruction-card';
    importCard.innerHTML = `
        <div class="instruction-card-header">
            <i class="fas fa-file-import" style="color: #f59e0b;"></i> Custom Dataset Importer
        </div>
        <div class="instruction-card-body">
            <p style="font-size: 0.82rem; margin-bottom: 0.75rem; color: var(--text-secondary);">
                Paste raw spreadsheet data (TSV, CSV, or spaces) to instantly generate a custom PostgreSQL table inside your local browser database!
            </p>
            
            <div style="margin-bottom: 0.6rem;">
                <label style="font-size: 0.75rem; font-weight: 600; display: block; margin-bottom: 0.25rem; color: var(--text-primary);">Table Name:</label>
                <input type="text" id="customTableName" placeholder="students" value="students" style="width: 100%; padding: 0.5rem; border-radius: 0.25rem; border: 1px solid var(--border-color); background: var(--bg-primary); color: var(--text-primary); font-size: 0.85rem;">
            </div>
            
            <div style="margin-bottom: 0.6rem;">
                <label style="font-size: 0.75rem; font-weight: 600; display: block; margin-bottom: 0.25rem; color: var(--text-primary);">Paste Raw Tabular Data:</label>
                <textarea id="customTableData" placeholder="Roll No\tName\tElective1\n247033PIF\tBhargav\tFinance..." rows="5" style="width: 100%; padding: 0.5rem; border-radius: 0.25rem; border: 1px solid var(--border-color); background: var(--bg-primary); color: var(--text-primary); font-family: monospace; font-size: 0.76rem; resize: vertical;"></textarea>
            </div>
            
            <button class="slide-nav-btn primary-btn" onclick="importCustomDataset()" style="width: 100%; justify-content: center; font-size: 0.82rem; padding: 0.6rem;">
                <i class="fas fa-file-import"></i> Parse & Import to PG
            </button>
            
            <div id="importLogs" style="margin-top: 0.75rem; font-size: 0.76rem; color: var(--text-secondary); background: var(--bg-tertiary); padding: 0.5rem; border-radius: 0.25rem; border: 1px solid var(--border-color); display: none; line-height: 1.3;"></div>
        </div>
    `;
    container.appendChild(importCard);

    // Inject sql-formatter library ESM module dynamically if not already loaded
    if (!window.sqlFormatter) {
        const script = document.createElement('script');
        script.type = 'module';
        script.textContent = `
            import { format } from 'https://cdn.jsdelivr.net/npm/sql-formatter@15.3.1/+esm';
            window.sqlFormatter = { format };
        `;
        document.head.appendChild(script);
    }

    initEditor("-- Write custom SQL here\nSELECT * FROM purchases LIMIT 5;\n");
}

async function importCustomDataset() {
    const tableNameInput = document.getElementById('customTableName');
    const tableDataTextarea = document.getElementById('customTableData');
    const logsDiv = document.getElementById('importLogs');
    
    if (!tableNameInput || !tableDataTextarea || !logsDiv) return;
    
    const tableNameRaw = tableNameInput.value.trim().toLowerCase();
    const rawData = tableDataTextarea.value;
    
    if (!tableNameRaw) {
        showToast("Please enter a valid table name (e.g. student_electives).", "warning");
        return;
    }
    
    // Validate table name (alphanumeric and underscores only)
    const tableName = tableNameRaw.replace(/[^a-z0-9_]/g, '');
    if (!tableName) {
        showToast("Table name must contain only alphanumeric characters and underscores.", "warning");
        return;
    }
    
    if (!rawData.trim()) {
        showToast("Please paste some spreadsheet data first.", "warning");
        return;
    }
    
    logsDiv.style.display = 'block';
    logsDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Parsing data...';
    
    const lines = rawData.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length < 2) {
        logsDiv.innerHTML = '<span style="color:#e74c3c;"><i class="fas fa-exclamation-triangle"></i> Dataset must contain at least 1 header row and 1 data row.</span>';
        return;
    }

    // Detect if this is the student elective registration dataset
    const isStudentElectiveDataset = /P\d{4,9}/.test(rawData) || rawData.includes('247033PIF') || rawData.includes('247033PAT') || rawData.includes('247034VCR');
    
    if (isStudentElectiveDataset) {
        logsDiv.innerHTML = '<i class="fas fa-magic fa-spin"></i> Intelligent MBA Elective Parser activated! Restructuring collapsed columns...';
        
        const headers = ["sn", "roll_no", "name", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "e10", "sem_iii_credits", "sem_iv_credits", "total_credits", "major", "minor"];
        const colTypes = ["INT", "TEXT", "TEXT", "INT", "INT", "INT", "INT", "INT", "INT", "INT", "INT", "INT", "INT", "INT", "INT", "INT", "TEXT", "TEXT"];
        
        const rows = [];
        const phrases = [
            "Financial Strategies", "Marketing Strategies", "Business Analytics", 
            "Management Consulting", "People & Communications", "People & Communicatio", 
            "Supply Chain Management", "Infrastructure Management"
        ];
        
        for (let line of lines) {
            const tokens = line.split(/\s+/).map(t => t.trim()).filter(t => t.length > 0);
            if (tokens.length < 5) continue;
            
            const firstToken = tokens[0];
            const secondToken = tokens[1];
            // Validate if it is a student row (Serial Number followed by Roll Number starting with P)
            if (!/^\d+$/.test(firstToken) || !/^P\d+$/.test(secondToken)) {
                continue;
            }
            
            const sn = parseInt(firstToken, 10);
            const roll_no = secondToken;
            
            // Find the index of the first digit token after the roll_no (starts the credits section)
            let firstDigitIdx = -1;
            for (let idx = 2; idx < tokens.length; idx++) {
                if (/^\d+$/.test(tokens[idx])) {
                    firstDigitIdx = idx;
                    break;
                }
            }
            
            if (firstDigitIdx === -1) continue;
            
            const name = tokens.slice(2, firstDigitIdx).join(' ');
            
            // Extract the 13 credits numbers starting from firstDigitIdx
            const creditTokens = tokens.slice(firstDigitIdx, firstDigitIdx + 13);
            const credits = creditTokens.map(c => parseInt(c, 10));
            while (credits.length < 13) credits.push(0);
            
            // Extract remaining text (Major/Minor)
            const remaining = tokens.slice(firstDigitIdx + 13).join(' ');
            let major = "General";
            let minor = "General";
            
            let matched = false;
            for (let p of phrases) {
                if (remaining.toLowerCase().startsWith(p.toLowerCase())) {
                    major = p;
                    if (major === "People & Communicatio") major = "People & Communications";
                    
                    const rest = remaining.slice(p.length).trim();
                    minor = rest;
                    for (let p2 of phrases) {
                        if (rest.toLowerCase().startsWith(p2.toLowerCase())) {
                            minor = p2;
                            if (minor === "People & Communicatio") minor = "People & Communications";
                            break;
                        }
                    }
                    matched = true;
                    break;
                }
            }
            
            if (!matched && remaining.trim().length > 0) {
                const words = tokens.slice(firstDigitIdx + 13);
                const half = Math.ceil(words.length / 2);
                major = words.slice(0, half).join(' ') || "General";
                minor = words.slice(half).join(' ') || "General";
            }
            
            const parsedRow = [
                sn, roll_no, name, 
                ...credits,
                major, minor
            ];
            rows.push(parsedRow);
        }
        
        try {
            await initDatabase();
            
            const columnsSchema = headers.map((h, idx) => `"${h}" ${colTypes[idx]}`).join(', ');
            await dbQuery(`DROP TABLE IF EXISTS "${tableName}" CASCADE;`);
            await dbQuery(`CREATE TABLE "${tableName}" (${columnsSchema});`);
            
            for (let r = 0; r < rows.length; r++) {
                const insertVals = rows[r];
                const placeholders = insertVals.map((_, idx) => `$${idx + 1}`).join(', ');
                await dbQuery(`INSERT INTO "${tableName}" VALUES (${placeholders});`, insertVals);
            }
            
            const columnsInfo = headers.map((h, idx) => {
                return { name: h, type: colTypes[idx] };
            });
            
            customTablesSchema = customTablesSchema.filter(ct => ct.name !== tableName);
            customTablesSchema.push({
                name: tableName,
                columns: columnsInfo
            });
            
            renderSchemaExplorer();
            
            logsDiv.innerHTML = `<span style="color:#2ecc71; font-weight:600;"><i class="fas fa-check-circle"></i> Success! parsed ${rows.length} student records into table <strong>"${tableName}"</strong> with columns like <code>roll_no</code>, <code>name</code>, <code>major</code>, <code>minor</code>! Try querying it below.</span>`;
            showToast(`Table "${tableName}" created with intelligent space-separated parser!`, "success");
            
            if (codeEditor) {
                codeEditor.setValue(`-- Run concentration analysis on your MBA cohort\nSELECT major, COUNT(*) AS students\nFROM ${tableName}\nGROUP BY major\nORDER BY students DESC;`);
            }
            return;
        } catch(err) {
            console.error(err);
            logsDiv.innerHTML = `<span style="color:#e74c3c;"><i class="fas fa-exclamation-triangle"></i> DB Error: ${err.message}</span>`;
            showToast("Database insertion failed.", "error");
            return;
        }
    }
    
    // Detect delimiter
    let delimiter = '\t';
    const firstLine = lines[0];
    if (firstLine.includes('\t')) {
        delimiter = '\t';
    } else if (firstLine.includes(',')) {
        delimiter = ',';
    } else {
        delimiter = /\s+/;
    }
    
    // Split header
    let headers = firstLine.split(delimiter).map(h => h.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_')).filter(h => h.length > 0);
    
    if (headers.length === 0) {
        logsDiv.innerHTML = '<span style="color:#e74c3c;"><i class="fas fa-exclamation-triangle"></i> Failed to parse any column headers.</span>';
        return;
    }
    
    const seenHeaders = {};
    headers = headers.map((h, idx) => {
        let cleanH = h;
        if (!cleanH) cleanH = `col_${idx + 1}`;
        if (seenHeaders[cleanH]) {
            seenHeaders[cleanH]++;
            cleanH = `${cleanH}_${seenHeaders[cleanH]}`;
        } else {
            seenHeaders[cleanH] = 1;
        }
        return cleanH;
    });
    
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
        let parts = lines[i].split(delimiter).map(p => p.trim());
        if (parts.length < headers.length) {
            while (parts.length < headers.length) parts.push('');
        } else if (parts.length > headers.length) {
            parts = parts.slice(0, headers.length);
        }
        rows.push(parts);
    }
    
    logsDiv.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Detected ${headers.length} columns and ${rows.length} rows. Analyzing types...`;
    
    // Infer types
    const colTypes = headers.map((_, colIdx) => {
        let isInt = true;
        let isFloat = true;
        let isDate = true;
        let hasNonNull = false;
        
        for (let row of rows) {
            const val = row[colIdx];
            if (val === '' || val === null || val === undefined || val.toLowerCase() === 'null') continue;
            
            hasNonNull = true;
            if (!/^-?\d+$/.test(val)) {
                isInt = false;
            }
            if (!/^-?\d+(\.\d+)?$/.test(val)) {
                isFloat = false;
            }
            if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) {
                isDate = false;
            }
        }
        
        if (!hasNonNull) return 'TEXT';
        if (isInt) return 'INT';
        if (isFloat) return 'NUMERIC';
        if (isDate) return 'DATE';
        return 'TEXT';
    });
    
    try {
        await initDatabase();
        
        const columnsSchema = headers.map((h, idx) => `"${h}" ${colTypes[idx]}`).join(', ');
        await dbQuery(`DROP TABLE IF EXISTS "${tableName}" CASCADE;`);
        await dbQuery(`CREATE TABLE "${tableName}" (${columnsSchema});`);
        
        for (let r = 0; r < rows.length; r++) {
            const rowData = rows[r];
            const insertVals = rowData.map((val, colIdx) => {
                if (val === '' || val === null || val === undefined || val.toLowerCase() === 'null') {
                    return null;
                }
                const type = colTypes[colIdx];
                if (type === 'INT') {
                    const parsed = parseInt(val, 10);
                    return isNaN(parsed) ? null : parsed;
                }
                if (type === 'NUMERIC') {
                    const parsed = parseFloat(val);
                    return isNaN(parsed) ? null : parsed;
                }
                return val;
            });
            
            const placeholders = insertVals.map((_, idx) => `$${idx + 1}`).join(', ');
            await dbQuery(`INSERT INTO "${tableName}" VALUES (${placeholders});`, insertVals);
        }
        
        const columnsInfo = headers.map((h, idx) => {
            return { name: h, type: colTypes[idx] };
        });
        
        customTablesSchema = customTablesSchema.filter(ct => ct.name !== tableName);
        customTablesSchema.push({
            name: tableName,
            columns: columnsInfo
        });
        
        renderSchemaExplorer();
        
        logsDiv.innerHTML = `<span style="color:#2ecc71; font-weight:600;"><i class="fas fa-check-circle"></i> Success! Table <strong>"${tableName}"</strong> is live with ${rows.length} rows! Try: <code>SELECT * FROM ${tableName} LIMIT 5;</code></span>`;
        showToast(`Table "${tableName}" created successfully!`, "success");
        
        if (codeEditor) {
            codeEditor.setValue(`-- Custom analytical query on ${tableName}\nSELECT * FROM ${tableName} LIMIT 5;`);
        }
    } catch(err) {
        console.error(err);
        logsDiv.innerHTML = `<span style="color:#e74c3c;"><i class="fas fa-exclamation-triangle"></i> DB Error: ${err.message}</span>`;
        showToast("Database insertion failed.", "error");
    }
}
window.importCustomDataset = importCustomDataset;

// Premium Results Exporter and Formatter Helpers
function exportSandboxCSV() {
    if (!lastSandboxQueryResult || lastSandboxQueryResult.length === 0) {
        showToast("No query results available to export.", "warning");
        return;
    }
    const data = lastSandboxQueryResult;
    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(",")];
    
    data.forEach(row => {
        const values = headers.map(header => {
            const cell = row[header] === null ? "" : row[header];
            // Escape double quotes and commas
            const escaped = ('' + cell).replace(/"/g, '""');
            return `"${escaped}"`;
        });
        csvRows.push(values.join(","));
    });
    
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", "sqlquest_sandbox_results.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("CSV file downloaded successfully!", "success");
}

function exportSandboxJSON() {
    if (!lastSandboxQueryResult || lastSandboxQueryResult.length === 0) {
        showToast("No query results available to export.", "warning");
        return;
    }
    const dataStr = JSON.stringify(lastSandboxQueryResult, null, 4);
    const blob = new Blob([dataStr], { type: "application/json;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", "sqlquest_sandbox_results.json");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("JSON file downloaded successfully!", "success");
}

function formatActiveSQL() {
    if (!codeEditor) return;
    if (!window.sqlFormatter) {
        showToast("Formatter library is loading, please try again in a moment...", "warning");
        return;
    }
    const rawSQL = codeEditor.getValue();
    if (!rawSQL.trim()) {
        showToast("SQL editor is empty.", "warning");
        return;
    }
    try {
        const formatted = window.sqlFormatter.format(rawSQL, {
            language: 'postgresql',
            keywordCase: 'upper',
            tabWidth: 4
        });
        codeEditor.setValue(formatted);
        showToast("SQL Prettified!", "success");
    } catch (e) {
        console.error(e);
        showToast("Syntax formatting failed: " + e.message, "error");
    }
}

window.exportSandboxCSV = exportSandboxCSV;
window.exportSandboxJSON = exportSandboxJSON;
window.formatActiveSQL = formatActiveSQL;

async function runSandboxQuery(query) {
    await initDatabase();
    let result = [];
    let errStr = null;
    try {
        result = await dbQuery(query);
    } catch(e) {
        errStr = e.message;
    }
    
    if (errStr) {
        document.getElementById('pane_output').innerHTML = `
            <div class="console-msg-item error">
                <i class="fas fa-exclamation-triangle"></i> SQL Compilation Error:<br>
                ${errStr}
            </div>
        `;
        document.getElementById('pane_console').innerHTML = `
            <div class="console-msg-item error">
                <i class="fas fa-times-circle"></i> Compilation failed inside Sandbox.
            </div>
        `;
        switchConsoleTab('output');
        return;
    }
    
    renderTableOutput('pane_output', result);
    
    // Cache result globally for CSV/JSON exports
    lastSandboxQueryResult = result;
    
    // Inject Sandbox Exporter Bar at the top of the output panel
    const outputPane = document.getElementById('pane_output');
    if (outputPane && result && result.length > 0) {
        const exporterBar = document.createElement('div');
        exporterBar.className = 'exporter-bar';
        exporterBar.innerHTML = `
            <span class="rows-count"><i class="fas fa-list"></i> ${result.length} rows returned</span>
            <div class="exporter-actions">
                <button onclick="exportSandboxCSV()" class="export-btn"><i class="fas fa-file-csv"></i> Export CSV</button>
                <button onclick="exportSandboxJSON()" class="export-btn"><i class="fas fa-file-code"></i> Export JSON</button>
            </div>
        `;
        outputPane.insertBefore(exporterBar, outputPane.firstChild);
    }
    
    switchConsoleTab('output');
    
    document.getElementById('pane_console').innerHTML = `
        <div class="console-msg-item info" style="background:#eafaf1; border-bottom-color:#d4efdf; color:#27ae60;">
            <i class="fas fa-check-circle"></i> Sandbox query executed successfully. Returned ${result.length} rows.
        </div>
    `;
}

// 20. Switch layouts from toggle btn
function handleToggleView() {
    const slidesView = document.getElementById('slidesView');
    if (slidesView.style.display === 'none') {
        showSlideDeck();
    } else {
        showPracticeMode();
    }
}

// Global nextLessonFlow registration
window.nextLessonFlow = nextLessonFlow;

// 21. App entry points
// 21. App entry points
window.onload = async () => {
    await initDatabase();
    initTheme();
    loadProgress();
    initGamification();
    
    // Safety binding helper
    const setClickSafe = (id, handler) => {
        const el = document.getElementById(id);
        if (el) {
            el.onclick = handler;
        }
    };
    
    // Wire main actions safely
    setClickSafe('slidePrevBtn', handleSlidePrev);
    setClickSafe('slideNextBtn', handleSlideNext);
    setClickSafe('toggleViewBtn', handleToggleView);
    setClickSafe('backDashboardBtn', showDashboard);
    setClickSafe('logoSection', showDashboard);
    
    // Sidebar list buttons safely
    const menuLessonsBtn = document.getElementById('menuLessonsBtn');
    if (menuLessonsBtn) {
        menuLessonsBtn.onclick = () => {
            menuLessonsBtn.classList.add('active');
            const menuPlaygroundBtn = document.getElementById('menuPlaygroundBtn');
            if (menuPlaygroundBtn) menuPlaygroundBtn.classList.remove('active');
            const menuCertBtn = document.getElementById('menuCertBtn');
            if (menuCertBtn) menuCertBtn.classList.remove('active');
            showDashboard();
        };
    }
    
    const menuPlaygroundBtn = document.getElementById('menuPlaygroundBtn');
    if (menuPlaygroundBtn) {
        menuPlaygroundBtn.onclick = () => {
            const menuLessonsBtn = document.getElementById('menuLessonsBtn');
            if (menuLessonsBtn) menuLessonsBtn.classList.remove('active');
            menuPlaygroundBtn.classList.add('active');
            const menuCertBtn = document.getElementById('menuCertBtn');
            if (menuCertBtn) menuCertBtn.classList.remove('active');
            
            // Open Sandbox practice pane directly
            activeSandboxMode = true;
            const dashboardView = document.getElementById('dashboardView');
            if (dashboardView) dashboardView.style.display = 'none';
            const workspaceView = document.getElementById('workspaceView');
            if (workspaceView) workspaceView.style.display = 'flex';
            const backDashboardBtn = document.getElementById('backDashboardBtn');
            if (backDashboardBtn) backDashboardBtn.style.display = 'block';
            const toggleViewBtn = document.getElementById('toggleViewBtn');
            if (toggleViewBtn) toggleViewBtn.style.display = 'none'; // hide slides in sandbox
            
            showPracticeMode();
        };
    }
    
    const menuCertBtn = document.getElementById('menuCertBtn');
    if (menuCertBtn) {
        menuCertBtn.onclick = () => {
            const menuLessonsBtn = document.getElementById('menuLessonsBtn');
            if (menuLessonsBtn) menuLessonsBtn.classList.remove('active');
            const menuPlaygroundBtn = document.getElementById('menuPlaygroundBtn');
            if (menuPlaygroundBtn) menuPlaygroundBtn.classList.remove('active');
            menuCertBtn.classList.add('active');
            
            // Show certificate preview modal
            const completed = Object.values(userProgress).filter(v => v === true || (v && v.completed === true)).length;
            const total = CURRICULUM.length;
            
            const modal = document.getElementById('modalOverlay');
            const modalTitle = document.getElementById('modalTitle');
            const modalBody = document.getElementById('modalBody');
            
            if (modalTitle) modalTitle.innerHTML = `<i class="fas fa-certificate"></i> Course Certificate Audit`;
            
            if (modalBody) {
                if (completed === total) {
                    modalBody.innerHTML = `
                        <div class="grad-badge" style="background: linear-gradient(135deg, gold, orange); color: #000; box-shadow: 0 0 25px rgba(255, 165, 0, 0.4);"><i class="fas fa-award"></i></div>
                        <div class="grad-title" style="background: linear-gradient(to right, gold, orange); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Official SQLQuest Certificate</div>
                        <div class="grad-text">
                            This certifies that you have completed all ${total} SQL learning chapters, passing each interactive database challenge, and successfully graduating as a SQLQuest Master.
                            <br><br>
                            <strong>Issued date:</strong> ${new Date().toLocaleDateString()}
                        </div>
                        <button class="grad-btn" onclick="closeModal()">Close Certificate</button>
                    `;
                } else {
                    modalBody.innerHTML = `
                        <div class="grad-badge" style="background: var(--bg-tertiary); color: var(--text-muted); box-shadow: none;"><i class="fas fa-lock"></i></div>
                        <div class="grad-title">Certificate Locked</div>
                        <div class="grad-text">
                            Complete all ${total} educational challenges to unlock your official graduation certificate.
                            <br><br>
                            <strong>Your current progress:</strong> ${completed} of ${total} challenges completed (${Math.round((completed/total)*100)}%).
                        </div>
                        <button class="grad-btn" onclick="closeModal()" style="background: var(--text-muted);">Continue Learning</button>
                    `;
                }
            }
            
            if (modal) modal.classList.add('show');
        };
    }

    // Unlock Gating Bypasser initialization
    const menuUnlockAllBtn = document.getElementById('menuUnlockAllBtn');
    if (menuUnlockAllBtn) {
        if (unlockAllLessons) {
            menuUnlockAllBtn.classList.add('active-unlock');
            menuUnlockAllBtn.innerHTML = '<i class="fas fa-lock-open"></i> Gating Bypassed';
        }
        
        menuUnlockAllBtn.onclick = () => {
            unlockAllLessons = !unlockAllLessons;
            localStorage.setItem('sqlquest_unlock_all', unlockAllLessons ? 'true' : 'false');
            
            if (unlockAllLessons) {
                menuUnlockAllBtn.classList.add('active-unlock');
                menuUnlockAllBtn.innerHTML = '<i class="fas fa-lock-open"></i> Gating Bypassed';
                showToast("All curriculum challenges successfully unlocked!", "success");
            } else {
                menuUnlockAllBtn.classList.remove('active-unlock');
                menuUnlockAllBtn.innerHTML = '<i class="fas fa-unlock-alt"></i> Unlock All Lessons';
                showToast("Linear curriculum lock gating restored.", "info");
            }
            
            // Re-render course details lists immediately
            loadProgress();
            const courses = ["SQL_I", "SQL_II", "SQL_III", "Dojo_SQL_I", "SQL_IV", "SQL_V", "SQL_VI", "SQL_VII", "SQL_VIII", "SQL_IX"];
            courses.forEach(c => {
                renderChaptersAccordion(c, `chapters_${c}`);
            });
        };
    }
    
    // Wire Lesson card Buttons safely
    const courses = ["SQL_I", "SQL_II", "SQL_III", "Dojo_SQL_I", "SQL_IV", "SQL_V", "SQL_VI", "SQL_VII", "SQL_VIII", "SQL_IX"];
    courses.forEach(c => {
        // Details Drawer Accordion toggles safely
        setClickSafe(`detailsBtn_${c}`, () => {
            toggleChaptersDrawer(`chapters_${c}`, `detailsBtn_${c}`);
        });
        
        // Start/Resume primary triggers safely
        setClickSafe(`resumeBtn_${c}`, () => {
            startCourse(c);
        });
        
        // Initial populate chapter lists
        renderChaptersAccordion(c, `chapters_${c}`);
    });
};

// =========================================================================
// =================== GAMIFICATION & SYSTEM FUNCTIONS ====================
// =========================================================================

function initGamification() {
    const saved = localStorage.getItem('sqlquest_gamification');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            userGamification = Object.assign(userGamification, parsed);
        } catch(e) {
            console.error("Failed to parse gamification data", e);
        }
    }
    
    // Ensure active tracking structures
    if (typeof userGamification.xp !== 'number') userGamification.xp = 0;
    if (typeof userGamification.streak !== 'number') userGamification.streak = 1;
    if (typeof userGamification.lastActiveDate !== 'string') userGamification.lastActiveDate = "";
    if (typeof userGamification.runsCount !== 'number') userGamification.runsCount = 0;
    if (typeof userGamification.semicolonSaves !== 'number') userGamification.semicolonSaves = 0;
    if (typeof userGamification.strictCorrect !== 'number') userGamification.strictCorrect = 0;
    if (!Array.isArray(userGamification.completedLessonIds)) userGamification.completedLessonIds = [];

    // Evaluate active daily streak
    calculateStreak();
    
    // Render profile card progress
    updateGamificationUI();
}

function saveGamification() {
    localStorage.setItem('sqlquest_gamification', JSON.stringify(userGamification));
}

function calculateStreak() {
    const todayStr = new Date().toISOString().split('T')[0];
    const lastActive = userGamification.lastActiveDate;
    
    if (!lastActive) {
        userGamification.lastActiveDate = todayStr;
        userGamification.streak = 1;
        saveGamification();
        return;
    }
    
    if (lastActive === todayStr) {
        return; // already active today
    }
    
    const todayDate = new Date(todayStr);
    const lastActiveDate = new Date(lastActive);
    
    // Calculate difference in days
    const diffTime = Math.abs(todayDate - lastActiveDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
        // consecutive days
        userGamification.streak += 1;
        userGamification.lastActiveDate = todayStr;
        saveGamification();
        
        // streak celebration bonus
        setTimeout(() => {
            awardXp(50, `Daily Streak! Day ${userGamification.streak} 🔥`);
        }, 1500);
    } else if (diffDays > 1) {
        // streak broken, reset to 1
        userGamification.streak = 1;
        userGamification.lastActiveDate = todayStr;
        saveGamification();
    }
}

function awardXp(amount, reason) {
    const oldLevel = Math.floor(userGamification.xp / 500) + 1;
    userGamification.xp += amount;
    const newLevel = Math.floor(userGamification.xp / 500) + 1;
    
    const todayStr = new Date().toISOString().split('T')[0];
    userGamification.lastActiveDate = todayStr;
    
    saveGamification();
    updateGamificationUI();
    
    // Spawn floating viewport toast
    spawnXpToast(amount, reason);
    
    // Play audio feedback chimes
    playXpChime();
    
    if (newLevel > oldLevel) {
        setTimeout(() => {
            playLevelUpChime();
            showLevelUpModal(newLevel);
        }, 800);
    }
}

function spawnXpToast(amount, reason) {
    const existing = document.querySelectorAll('.xp-toast');
    existing.forEach(e => e.remove());
    
    const toast = document.createElement('div');
    toast.className = 'xp-toast';
    toast.innerHTML = `
        <div class="xp-toast-icon"><i class="fas fa-bolt" style="color: #f1c40f;"></i></div>
        <div>+${amount} XP <span style="font-weight: normal; opacity: 0.85;">(${reason})</span></div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 20);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3000);
}

function playXpChime() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.12); // G5
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
    } catch(e) {}
}

function playLevelUpChime() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Arpeggio C4 to C6
        notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.07);
            gain.gain.setValueAtTime(0.06, ctx.currentTime + idx * 0.07);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.07 + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + idx * 0.07);
            osc.stop(ctx.currentTime + idx * 0.07 + 0.45);
        });
    } catch(e) {}
}

function showLevelUpModal(level) {
    const modal = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    if (!modal || !modalTitle || !modalBody) return;
    
    modalTitle.innerHTML = `<i class="fas fa-chevron-circle-up" style="color: #2ecc71;"></i> Level Up!`;
    modalBody.innerHTML = `
        <div class="grad-badge" style="background: linear-gradient(135deg, #00b894, #2ecc71); color: #fff; box-shadow: 0 0 25px rgba(46, 204, 113, 0.4);"><i class="fas fa-ninja"></i></div>
        <div class="grad-title">Level ${level} Reached!</div>
        <div class="grad-text">
            Sensational progress! You have advanced to Level ${level} and unlocked a new SQL ninja rank. Keep writing elegant database code!
        </div>
        <button class="grad-btn" onclick="closeModal()">Awesome!</button>
    `;
    modal.classList.add('show');
    
    if (typeof confetti === 'function') {
        confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    }
}

function updateGamificationUI() {
    const xp = userGamification.xp;
    const currentLevel = Math.floor(xp / 500) + 1;
    const levelXp = xp % 500;
    
    const titles = [
        "SQL Novice 🥖",
        "Query Apprentice 🛠️",
        "Syntax Squire 🛡️",
        "Data Sorcerer 🔮",
        "Aggregation Adept 🧬",
        "Joiner Knight ⚔️",
        "Database Deacon 📿",
        "Index Warlord 🗡️",
        "SQLQuest Legend 🏆",
        "Grandmaster Ninja 🥷"
    ];
    const titleIndex = Math.min(currentLevel - 1, titles.length - 1);
    const profileTitle = titles[titleIndex];
    
    const profileTitleEl = document.getElementById('profileTitle');
    if (profileTitleEl) profileTitleEl.innerText = profileTitle;
    
    const profileLevelTextEl = document.getElementById('profileLevelText');
    if (profileLevelTextEl) profileLevelTextEl.innerText = `Level ${currentLevel}`;
    
    const profileXpTextEl = document.getElementById('profileXpText');
    if (profileXpTextEl) profileXpTextEl.innerText = `${levelXp} / 500 XP`;
    
    const profileXpFillEl = document.getElementById('profileXpFill');
    if (profileXpFillEl) {
        const percent = Math.min(Math.round((levelXp / 500) * 100), 100);
        profileXpFillEl.style.width = `${percent}%`;
    }
    
    const profileStreakCountEl = document.getElementById('profileStreakCount');
    if (profileStreakCountEl) {
        profileStreakCountEl.innerText = `${userGamification.streak} Day Streak!`;
    }
    
    // Dynamically update the header username and level
    const headerProfileEl = document.querySelector('.user-name-lv');
    if (headerProfileEl) {
        headerProfileEl.innerHTML = `blue(Lv.${currentLevel}) <i class="fas fa-caret-down"></i>`;
    }
    
    refreshTrophyUIOnly();
}

function refreshTrophyUIOnly() {
    // Semicolon Savior
    let semicolonCount = 0;
    for (let lid in userProgress) {
        const entry = userProgress[lid];
        if (entry && entry.completed && entry.query && stripComments(entry.query).trim().endsWith(';')) {
            semicolonCount++;
        }
    }
    const semUnlocked = semicolonCount >= 10;
    
    // Strictness Sentinel
    const lowercaseKeywordsList = [
        "select", "from", "where", "and", "or", "not", "like", "order", "by", 
        "desc", "asc", "limit", "group", "having", "distinct", "join", "left", 
        "inner", "on", "as", "insert", "update", "delete", "into", "values", "set", "sum", "avg", "count", "max", "min",
        "is", "null"
    ];
    let strictCount = 0;
    for (let lid in userProgress) {
        const entry = userProgress[lid];
        if (entry && entry.completed && entry.query) {
            const qClean = stripComments(entry.query);
            const q = qClean.replace(/'[^']*'/g, "''");
            const words = q.toLowerCase().split(/[\s,;\(\)\*]+/).filter(w => w.trim() !== '');
            let hasLowercaseKeyword = false;
            for (let qw of words) {
                if (lowercaseKeywordsList.includes(qw)) {
                    const matches = q.match(new RegExp(`\\b${qw}\\b`, 'g'));
                    if (matches && matches.some(m => m === qw)) {
                        hasLowercaseKeyword = true;
                        break;
                    }
                }
            }
            if (!hasLowercaseKeyword) {
                strictCount++;
            }
        }
    }
    const strictUnlocked = strictCount >= 5;
    
    // Aggregate Alchemist
    let aggregateCount = 0;
    const aggKeywords = ["SUM", "AVG", "COUNT", "MAX", "MIN", "GROUP BY"];
    for (let lid in userProgress) {
        const entry = userProgress[lid];
        if (entry && entry.completed && entry.query) {
            const qUpper = entry.query.toUpperCase();
            if (aggKeywords.some(ak => qUpper.includes(ak))) {
                aggregateCount++;
            }
        }
    }
    const aggUnlocked = aggregateCount >= 5;
    
    // Joiner Legend
    let joinCount = 0;
    for (let lid in userProgress) {
        const entry = userProgress[lid];
        if (entry && entry.completed && entry.query) {
            const qUpper = entry.query.toUpperCase();
            if (qUpper.includes("JOIN")) {
                joinCount++;
            }
        }
    }
    const joinUnlocked = joinCount >= 5;
    
    // Safe Writer
    let hasInsert = false;
    let hasUpdate = false;
    let hasDelete = false;
    for (let lid in userProgress) {
        const entry = userProgress[lid];
        if (entry && entry.completed && entry.query) {
            const qUpper = entry.query.toUpperCase();
            if (qUpper.includes("INSERT")) hasInsert = true;
            if (qUpper.includes("UPDATE")) hasUpdate = true;
            if (qUpper.includes("DELETE")) hasDelete = true;
        }
    }
    const writeUnlocked = hasInsert && hasUpdate && hasDelete;
    
    // Update classlists in real-time
    applyTrophyClass("ach_semicolon", semUnlocked);
    applyTrophyClass("ach_strict", strictUnlocked);
    applyTrophyClass("ach_aggregate", aggUnlocked);
    applyTrophyClass("ach_join", joinUnlocked);
    applyTrophyClass("ach_write", writeUnlocked);
}

function applyTrophyClass(id, unlocked) {
    const el = document.getElementById(id);
    if (!el) return;
    if (unlocked) {
        el.classList.remove('locked');
        el.classList.add('unlocked');
    } else {
        el.classList.add('locked');
        el.classList.remove('unlocked');
    }
}

function checkMilestonesOnCompletion(lessonId) {
    if (!userGamification.completedLessonIds.includes(lessonId)) {
        userGamification.completedLessonIds.push(lessonId);
    }
    checkAchievements();
}

function checkAchievements() {
    // 1. Semicolon Savior
    let semicolonCount = 0;
    for (let lid in userProgress) {
        const entry = userProgress[lid];
        if (entry && entry.completed && entry.query && stripComments(entry.query).trim().endsWith(';')) {
            semicolonCount++;
        }
    }
    userGamification.semicolonSaves = semicolonCount;
    const semUnlocked = semicolonCount >= 10;
    
    // 2. Strictness Sentinel
    const lowercaseKeywordsList = [
        "select", "from", "where", "and", "or", "not", "like", "order", "by", 
        "desc", "asc", "limit", "group", "having", "distinct", "join", "left", 
        "inner", "on", "as", "insert", "update", "delete", "into", "values", "set", "sum", "avg", "count", "max", "min",
        "is", "null"
    ];
    let strictCount = 0;
    for (let lid in userProgress) {
        const entry = userProgress[lid];
        if (entry && entry.completed && entry.query) {
            const qClean = stripComments(entry.query);
            const q = qClean.replace(/'[^']*'/g, "''");
            const words = q.toLowerCase().split(/[\s,;\(\)\*]+/).filter(w => w.trim() !== '');
            let hasLowercaseKeyword = false;
            for (let qw of words) {
                if (lowercaseKeywordsList.includes(qw)) {
                    const matches = q.match(new RegExp(`\\b${qw}\\b`, 'g'));
                    if (matches && matches.some(m => m === qw)) {
                        hasLowercaseKeyword = true;
                        break;
                    }
                }
            }
            if (!hasLowercaseKeyword) {
                strictCount++;
            }
        }
    }
    userGamification.strictCorrect = strictCount;
    const strictUnlocked = strictCount >= 5;
    
    // 3. Aggregate Alchemist
    let aggregateCount = 0;
    const aggKeywords = ["SUM", "AVG", "COUNT", "MAX", "MIN", "GROUP BY"];
    for (let lid in userProgress) {
        const entry = userProgress[lid];
        if (entry && entry.completed && entry.query) {
            const qUpper = entry.query.toUpperCase();
            if (aggKeywords.some(ak => qUpper.includes(ak))) {
                aggregateCount++;
            }
        }
    }
    const aggUnlocked = aggregateCount >= 5;
    
    // 4. Joiner Legend
    let joinCount = 0;
    for (let lid in userProgress) {
        const entry = userProgress[lid];
        if (entry && entry.completed && entry.query) {
            const qUpper = entry.query.toUpperCase();
            if (qUpper.includes("JOIN")) {
                joinCount++;
            }
        }
    }
    const joinUnlocked = joinCount >= 5;
    
    // 5. Safe Writer
    let hasInsert = false;
    let hasUpdate = false;
    let hasDelete = false;
    for (let lid in userProgress) {
        const entry = userProgress[lid];
        if (entry && entry.completed && entry.query) {
            const qUpper = entry.query.toUpperCase();
            if (qUpper.includes("INSERT")) hasInsert = true;
            if (qUpper.includes("UPDATE")) hasUpdate = true;
            if (qUpper.includes("DELETE")) hasDelete = true;
        }
    }
    const writeUnlocked = hasInsert && hasUpdate && hasDelete;
    
    // Check transitions
    evaluateTrophyUnlockTransition("ach_semicolon", semUnlocked, "Semicolon Savior");
    evaluateTrophyUnlockTransition("ach_strict", strictUnlocked, "Strictness Sentinel");
    evaluateTrophyUnlockTransition("ach_aggregate", aggUnlocked, "Aggregate Alchemist");
    evaluateTrophyUnlockTransition("ach_join", joinUnlocked, "Joiner Legend");
    evaluateTrophyUnlockTransition("ach_write", writeUnlocked, "Safe Writer");
    
    saveGamification();
}

function evaluateTrophyUnlockTransition(id, unlocked, trophyName) {
    const el = document.getElementById(id);
    if (!el) return;
    
    const wasLocked = el.classList.contains('locked');
    if (unlocked) {
        el.classList.remove('locked');
        el.classList.add('unlocked');
        
        if (wasLocked) {
            // First time unlocking, reward XP!
            awardXp(100, `Unlocked Trophy: ${trophyName} 🏆`);
        }
    } else {
        el.classList.add('locked');
        el.classList.remove('unlocked');
    }
}


// ==========================================
// ============= SMART LINTER =============
// ==========================================

function getDescriptiveError(query, errMessage) {
    const queryWithoutComments = stripComments(query);
    const queryLower = queryWithoutComments.toLowerCase();
    
    // 1. Missing Semicolon Check
    if (!queryWithoutComments.trim().endsWith(';')) {
        return {
            title: "Missing Semicolon Warning",
            advice: "Your query does not end with a semicolon (<code>;</code>). While some database engines are lenient, standard SQL rules mandate terminating all queries with a semicolon to demarcate statements. Add a <code>;</code> at the very end."
        };
    }
    
    // 2. Lowercase Keywords Check
    const lowercaseKeywords = [
        "select", "from", "where", "and", "or", "not", "like", "order", "by", 
        "desc", "asc", "limit", "group", "having", "distinct", "join", "left", 
        "inner", "on", "as", "insert", "update", "delete", "into", "values", "set", "sum", "avg", "count", "max", "min",
        "is", "null"
    ];
    const strippedQuery = queryWithoutComments.replace(/'[^']*'/g, "''");
    const words = strippedQuery.toLowerCase().split(/[\s,;\(\)\*]+/).filter(w => w.trim() !== '');
    let lowercaseFound = [];
    for (let qw of words) {
        if (lowercaseKeywords.includes(qw)) {
            const matches = strippedQuery.match(new RegExp(`\\b${qw}\\b`, 'g'));
            if (matches && matches.some(m => m === qw)) {
                if (!lowercaseFound.includes(qw.toUpperCase())) {
                    lowercaseFound.push(qw.toUpperCase());
                }
            }
        }
    }
    if (lowercaseFound.length > 0) {
        return {
            title: "Lowercase Keywords Warning",
            advice: `Strict Case Rule violation: You wrote SQL keywords (<code>${lowercaseFound.join(', ')}</code>) in lowercase. In SQLQuest and professional database systems, standard convention strictly mandates writing core SQL commands in <strong>UPPERCASE</strong> (e.g. SELECT, FROM). Write them in capital letters.`
        };
    }
    
    // 3. Unsafe Update/Delete Check
    const isWrite = queryLower.includes('update') || queryLower.includes('delete');
    if (isWrite && !queryLower.includes('where')) {
        return {
            title: "Dangerous Write Operation Blocked",
            advice: "<strong>CRITICAL ERROR:</strong> You are executing an <code>UPDATE</code> or <code>DELETE</code> command without a <code>WHERE</code> filter. In a real-world database, this is an extremely high-risk action that will overwrite or delete <strong>every single row</strong> in the table. SQLQuest strict security rules block this query. Add a specific <code>WHERE</code> condition to target specific rows."
        };
    }
    
    // 4. Default error handling
    return {
        title: "SQL Compilation Error",
        advice: `The database engine returned the following compilation error:<br><pre style="background: rgba(0,0,0,0.05); padding: 0.5rem; border-radius: 4px; font-family: monospace; font-size: 0.72rem; white-space: pre-wrap; margin-top: 0.5rem;">${errMessage}</pre>Please inspect your syntax, table names, or brackets.`
    };
}


// ==========================================
// ========== QUERY EXPLAINER PANEL ==========
// ==========================================

function explainQuery(query) {
    const cleanQuery = stripComments(query);
    const qLower = cleanQuery.toLowerCase().trim();
    const cleanQ = qLower.replace(/'[^']*'/g, "''");
    
    const active = {
        FROM: cleanQ.includes('from'),
        JOIN: cleanQ.includes('join'),
        WHERE: cleanQ.includes('where'),
        GROUP_BY: cleanQ.includes('group by'),
        HAVING: cleanQ.includes('having'),
        SELECT: cleanQ.includes('select'),
        ORDER_BY: cleanQ.includes('order by'),
        LIMIT: cleanQ.includes('limit')
    };
    
    const translations = [];
    
    // 1. FROM
    if (active.FROM) {
        const fromMatch = cleanQ.match(/from\s+([a-zA-Z0-9_]+)/);
        const tableName = fromMatch ? fromMatch[1] : 'the target table';
        translations.push({
            clause: "FROM",
            text: `Start by opening and scanning the <strong>${tableName}</strong> table in the database.`
        });
    }
    
    // 2. JOIN
    if (active.JOIN) {
        const joinMatch = cleanQ.match(/(left|inner|right)?\s*join\s+([a-zA-Z0-9_]+)\s+on\s+([a-zA-Z0-9_\.]+)\s*=\s*([a-zA-Z0-9_\.]+)/);
        if (joinMatch) {
            const joinType = (joinMatch[1] || 'inner').toUpperCase();
            const joinTable = joinMatch[2];
            translations.push({
                clause: "JOIN",
                text: `Relate and merge records with the <strong>${joinTable}</strong> table using a <strong>${joinType} JOIN</strong> relationship.`
            });
        } else {
            translations.push({
                clause: "JOIN",
                text: "Perform a relational table JOIN to combine related fields."
            });
        }
    }
    
    // 3. WHERE
    if (active.WHERE) {
        const whereIdx = qLower.indexOf('where');
        let rawWhere = cleanQuery.substring(whereIdx + 5).trim();
        const nextClauses = ['group by', 'having', 'order by', 'limit', ';'];
        let endIdx = rawWhere.length;
        for (let nc of nextClauses) {
            const idx = rawWhere.toLowerCase().indexOf(nc);
            if (idx !== -1 && idx < endIdx) endIdx = idx;
        }
        rawWhere = rawWhere.substring(0, endIdx).trim().replace(/;$/, '');
        translations.push({
            clause: "WHERE",
            text: `Filter out and discard rows that do not satisfy the condition: <strong>${rawWhere}</strong>.`
        });
    }
    
    // 4. GROUP BY
    if (active.GROUP_BY) {
        const groupIdx = qLower.indexOf('group by');
        let rawGroup = cleanQuery.substring(groupIdx + 8).trim();
        const nextClauses = ['having', 'order by', 'limit', ';'];
        let endIdx = rawGroup.length;
        for (let nc of nextClauses) {
            const idx = rawGroup.toLowerCase().indexOf(nc);
            if (idx !== -1 && idx < endIdx) endIdx = idx;
        }
        rawGroup = rawGroup.substring(0, endIdx).trim().replace(/;$/, '');
        translations.push({
            clause: "GROUP BY",
            text: `Group the filtered records together based on matching values in the column(s): <strong>${rawGroup}</strong>.`
        });
    }
    
    // 5. HAVING
    if (active.HAVING) {
        const havingIdx = qLower.indexOf('having');
        let rawHaving = cleanQuery.substring(havingIdx + 6).trim();
        const nextClauses = ['order by', 'limit', ';'];
        let endIdx = rawHaving.length;
        for (let nc of nextClauses) {
            const idx = rawHaving.toLowerCase().indexOf(nc);
            if (idx !== -1 && idx < endIdx) endIdx = idx;
        }
        rawHaving = rawHaving.substring(0, endIdx).trim().replace(/;$/, '');
        translations.push({
            clause: "HAVING",
            text: `Filter the categorized groups, keeping only those groups that meet the summary condition: <strong>${rawHaving}</strong>.`
        });
    }
    
    // 6. SELECT
    if (active.SELECT) {
        const selectIdx = qLower.indexOf('select');
        const fromIdx = qLower.indexOf('from');
        let rawSelect = cleanQuery.substring(selectIdx + 6, fromIdx).trim();
        
        let hasAggs = false;
        if (cleanQ.includes('sum(') || cleanQ.includes('avg(') || cleanQ.includes('count(') || cleanQ.includes('max(') || cleanQ.includes('min(')) {
            hasAggs = true;
        }
        
        if (hasAggs) {
            translations.push({
                clause: "SELECT",
                text: `Compute aggregate sums, counts, or averages, and format only the columns: <strong>${rawSelect}</strong> for output display.`
            });
        } else {
            translations.push({
                clause: "SELECT",
                text: `Project, extract, and format only the column values: <strong>${rawSelect}</strong>.`
            });
        }
    }
    
    // 7. ORDER BY
    if (active.ORDER_BY) {
        const orderIdx = qLower.indexOf('order by');
        let rawOrder = cleanQuery.substring(orderIdx + 8).trim();
        const nextClauses = ['limit', ';'];
        let endIdx = rawOrder.length;
        for (let nc of nextClauses) {
            const idx = rawOrder.toLowerCase().indexOf(nc);
            if (idx !== -1 && idx < endIdx) endIdx = idx;
        }
        rawOrder = rawOrder.substring(0, endIdx).trim().replace(/;$/, '');
        translations.push({
            clause: "ORDER BY",
            text: `Sort the final output records by column(s): <strong>${rawOrder}</strong>.`
        });
    }
    
    // 8. LIMIT
    if (active.LIMIT) {
        const limitIdx = qLower.indexOf('limit');
        let rawLimit = cleanQuery.substring(limitIdx + 5).trim().replace(/;$/, '');
        translations.push({
            clause: "LIMIT",
            text: `Slice the output to return only the first <strong>${rawLimit}</strong> rows.`
        });
    }
    
    return {
        activeSteps: active,
        translations: translations
    };
}

function updateExecutionPlanAndExplainer(query) {
    const pipelineContainer = document.getElementById('executionPipelineContainer');
    const translationList = document.getElementById('queryTranslationList');
    if (!pipelineContainer || !translationList) return;
    
    pipelineContainer.innerHTML = '';
    translationList.innerHTML = '';
    
    const explanation = explainQuery(query);
    const active = explanation.activeSteps;
    
    const stepsData = [
        { key: "FROM", label: "1. FROM", desc: "Locates the table(s) and pulls raw rows." },
        { key: "JOIN", label: "2. JOIN", desc: "Merges rows from multiple tables using keys." },
        { key: "WHERE", label: "3. WHERE", desc: "Filters rows based on target conditions." },
        { key: "GROUP_BY", label: "4. GROUP BY", desc: "Categorizes records into summary groups." },
        { key: "HAVING", label: "5. HAVING", desc: "Filters the groups that fail conditions." },
        { key: "SELECT", label: "6. SELECT", desc: "Gathers columns to display & sums values." },
        { key: "ORDER_BY", label: "7. ORDER BY", desc: "Sorts rows in ascending/descending order." },
        { key: "LIMIT", label: "8. LIMIT", desc: "Paints only the first few records." }
    ];
    
    const getActiveKey = (key) => {
        if (key === 'GROUP_BY') return active.GROUP_BY;
        if (key === 'ORDER_BY') return active.ORDER_BY;
        return active[key];
    };
    
    stepsData.forEach((step, idx) => {
        const isActive = getActiveKey(step.key);
        
        const box = document.createElement('div');
        box.className = `pipeline-step-box ${isActive ? 'active' : ''}`;
        box.innerHTML = `
            ${step.label}
            <span class="tooltip-bubble">${step.desc}</span>
        `;
        pipelineContainer.appendChild(box);
        
        if (idx < stepsData.length - 1) {
            const arrow = document.createElement('div');
            arrow.className = 'pipeline-arrow';
            arrow.innerHTML = '<i class="fas fa-chevron-right"></i>';
            pipelineContainer.appendChild(arrow);
        }
    });
    
    if (explanation.translations.length === 0) {
        translationList.innerHTML = `<div style="font-size: 0.76rem; color: #7f8c8d; font-style: italic;">No clauses identified. Enter a query to explain.</div>`;
    } else {
        explanation.translations.forEach(t => {
            const bullet = document.createElement('div');
            bullet.className = 'translation-bullet-item';
            bullet.innerHTML = `
                <i class="fas fa-arrow-circle-right"></i>
                <div>
                    <strong>${t.clause}</strong> — ${t.text}
                </div>
            `;
            translationList.appendChild(bullet);
        });
    }
}

