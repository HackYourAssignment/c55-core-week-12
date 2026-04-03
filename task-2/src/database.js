// database.js
// Your task: implement each function below using better-sqlite3.
// The function signatures are identical to storage.js so you can
// compare the two files side by side.
//
// When every function works correctly, `node app.js` should
// print exactly the same output as it did with storage.js.

import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_FILE = join(__dirname, '../data/flashcards.db');

const db = new Database(DB_FILE);

// ----------------------------------------------------------------
// Decks
// ----------------------------------------------------------------

export function getAllDecks() {
  return db.prepare(`SELECT * FROM decks`).all();
}

export function getDeckById(id) {
  const row = db.prepare(`SELECT * FROM decks WHERE id = ?`).get(id);
  return row || null;
}

export function addDeck(name, description) {
  const result = db
    .prepare(`INSERT INTO decks (name, description) VALUES (?, ?)`)
    .run(name, description || null);

  return db
    .prepare(`SELECT * FROM decks WHERE id = ?`)
    .get(result.lastInsertRowid);
}

export function deleteDeck(deckId) {
  const result = db
    .prepare(`DELETE FROM decks WHERE id = ?`)
    .run(deckId);

  return result.changes > 0;
}

// ----------------------------------------------------------------
// Cards
// ----------------------------------------------------------------

export function getAllCardsForDeck(deckId) {
  return db
    .prepare(`SELECT * FROM cards WHERE deck_id = ?`)
    .all(deckId);
}

export function addCard(question, answer, deckId) {
  const result = db
    .prepare(`
      INSERT INTO cards (question, answer, learned, deck_id)
      VALUES (?, ?, 0, ?)
    `)
    .run(question, answer, deckId);

  return db
    .prepare(`SELECT * FROM cards WHERE id = ?`)
    .get(result.lastInsertRowid);
}

export function markCardLearned(cardId) {
  const result = db
    .prepare(`UPDATE cards SET learned = 1 WHERE id = ?`)
    .run(cardId);

  if (result.changes === 0) return null;

  const updatedCard = db
    .prepare(`SELECT * FROM cards WHERE id = ?`)
    .get(cardId);
  updatedCard.learned = true
  return updatedCard
}

export function deleteCard(cardId) {
  const result = db
    .prepare(`DELETE FROM cards WHERE id = ?`)
    .run(cardId);

  return result.changes > 0;
}