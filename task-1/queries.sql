-- Question 1: 
-- List the title and published year of every book
-- in the 'Science Fiction' genre, ordered by published year (oldest first).

SELECT * FROM books WHERE genre = 'Science Fiction'
ORDER BY published_year DESC;


-- Question 2:
-- Show every book published before 1950.
-- Display the title and year only.

SELECT title, published_year  FROM books WHERE published_year < 1950;

-- Question 3: 
-- Show every book in the database along with its author's full name.
-- Combine first_name and last_name into a single column called author.

SELECT title, a.first_name || ' ' || a.last_name as author
FROM books b
INNER JOIN authors a ON b.author_id = a.id;

-- Question 4:
-- List all books written by Stephen King.
-- Show the title and published year, ordered by year.

SELECT title, published_year
FROM books b
INNER JOIN authors a ON b.author_id = a.id
WHERE a.last_name = 'King'
ORDER BY published_year DESC;

-- Question 5: 
-- Add yourself as a new author. Use your real name, or make one up.
-- Pick any nationality and birth year.

INSERT INTO authors 
(id, first_name, last_name, nationality, birth_year)
VALUES (25, 'Jawad', 'Al Bdiwi', 'Syrian', '1994');

-- ALTERNATIVE SYNTAX
-- INSERT INTO authors
-- SELECT
-- 25 AS id
-- , 'Jawad' AS first_name
-- , 'Al Bdiwi' AS last_name
-- , 'Syrian' AS nationality
-- , 1994 AS birth_year;

-- Question 6:
-- Add one book for the author you just inserted.
-- It can be a real book or a made-up one.

INSERT INTO books
(id, title, published_year genre, author_id)
VALUES (101, 'SQL for Beginners', 2026, 'Non-fiction', 25);

-- ALTERNATIVE SYNTAX
-- INSERT INTO books
-- SELECT
-- 101 AS id
-- , 'SQL for Beginners' AS title
-- , 2026 AS published_year
-- 'Non-fiction' AS genre
-- 25 AS author_id

-- QUESTION 7:
-- The genre for "The Dark Tower: The Gunslinger" was entered incorrectly as 'Fantasy'.
-- It should be 'Horror'. Write an UPDATE to fix it,
-- then verify the change with a SELECT.

UPDATE books
SET genre = 'Horror'
WHERE title = 'The Dark Tower: The Gunslinger';

SELECT title, genre
FROM books
WHERE title = 'The Dark Tower: The Gunslinger';


-- Question 8:
-- Delete the book you added in Question 6.
-- Make sure your query targets only that specific row.

DELETE * FROM books
WHERE id = 101;
