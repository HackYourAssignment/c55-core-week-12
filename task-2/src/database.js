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
  // TODO: return all rows from the decks table
  try {
    const stmt = db.prepare('SELECT * FROM decks');
    const decks = stmt.all();
    return decks;
  } catch (err) {
    throw new Error(`Failed to load decks: ${err.message}`);
  }
}

export function getDeckById(id) {
  // TODO: return the deck row with the given id, or null if not found
  try {
    const stmt = db.prepare('SELECT * FROM decks WHERE id = ?');
    const deck = stmt.get(id);
    return deck || null;
  } catch (err) {
    throw new Error(`Failed to fetch deck with id ${id}: ${err.message}`);
  }
}

export function addDeck(name, description) {
  // TODO: insert a new deck and return the new row (including its id)
  try {
    const stmt = db.prepare(`
      INSERT INTO decks (name, description)
      VALUES (?, ?)
      `);
    const result = stmt.run(name, description);
    const deck = db.prepare('SELECT * FROM decks WHERE id = ?').get(result.lastInsertRowid);
    return deck;
  } catch (err) {
    throw new Error(`Failed to add deck: ${err.message}`);
  }
}
export function deleteDeck(id) {
  // TODO: delete the deck with the given id
  //       return true if a row was deleted, false otherwise
  try {
    const stmt = db.prepare('DELETE FROM decks WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  } catch (err) {
    throw new Error(`Failed to delete deck with id: ${id}: ${err.message}`);
  }
}

// ----------------------------------------------------------------
// Cards
// ----------------------------------------------------------------

export function getAllCardsForDeck(deckId) {
  // TODO: return all card rows whose deckId matches
  try {
    const stmt = db.prepare(`
      SELECT * FROM cards WHERE id = ?`);
    const cards = stmt.all(deckId);

    return cards;
  } catch (err) {
    throw new Error(`Failed to load cards for deck ${deckId}: ${err.message}`);
  }
}

export function addCard(question, answer, deckId) {
  // TODO: insert a new card and return the new row (including its id)
  try {
    const stmt = db.prepare(`
  INSERT INTO cards (question, answer, learned, deckId)
  VALUES (?, ?, 0, ?)
  
  `);
    const result = stmt.run(question, answer, deckId);
    const card = db.prepare('SELECT * FROM cards WHERE id = ?').get(result.lastInsertRowid);
    return card;
  } catch (err) {
    throw new Error(`Failed to add card: ${err.message}`);
  }
}

export function markCardLearned(cardId) {
  // TODO: set learned = 1 for the card with the given id
  //       return the updated row, or null if not found
  try {
    const stmt = db.prepare(`
      UPDATE cards 
      SET learned = 1
      WHERE id = ?
      `);
    const result = stmt.run(cardId);
    if (result.changes === 0) {
      return null;
    }
    const card = db.prepare(`SELECT * FROM cards WHERE id = ?`).get(cardId);
    return card;
  } catch (err) {
    throw new Error(`Failed to mark card learned: ${err.message}`);
  }
}
export function deleteCard(cardId) {
  // TODO: delete the card with the given id
  //       return true if a row was deleted, false otherwise
  try {
    const stmt = db.prepare(`
  DELETE FROM cards WHERE id = ?
  
  `);
    const result = stmt.run(cardId);
    return result.changes > 0;
  } catch (err) {
    throw new Error(`Failed to delete card with id: ${cardId}: ${err.message}`);
  }
}
