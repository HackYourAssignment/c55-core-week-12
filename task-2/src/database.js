// database.js
// Your task: implement each function below using better-sqlite3.
// The function signatures are identical to storage.js so you can
// compare the two files side by side.
//
// When every function works correctly, `node app.js` should
// print exactly the same output as it did with storage.js.
import Database from "better-sqlite3";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_FILE = join(__dirname, "../data/flashcards.db");

const db = new Database(DB_FILE);

// ----------------------------------------------------------------
// Decks
// ----------------------------------------------------------------

export function getAllDecks() {
  const stmt = db.prepare("SELECT * FROM decks");
  const rows = stmt.all();
  return rows;
  //throw new Error('Not implemented');
}

export function getDeckById(id) {
  const stmt = db.prepare("SELECT * FROM decks WHERE id = ? ");
  const getDeck = stmt.get(id);
  return getDeck ?? null;
  //throw new Error('Not implemented');
}

export function addDeck(name, description) {
  const stmt = db.prepare(
    "INSERT INTO decks (name, description) VALUES (?, ?)",
  );
  const add_deck = stmt.run(name, description);
  return {
    id: add_deck.lastInsertRowid,
    name,
    description,
  };
  //throw new Error('Not implemented');
}

export function deleteDeck(deckId) {
  const stmt = db.prepare("DELETE FROM decks WHERE id = ?");
  const deleteDeck = stmt.run(deckId);
  return deleteDeck.changes > 0;
  //throw new Error('Not implemented');
}

// ----------------------------------------------------------------
// Cards
// ----------------------------------------------------------------

export function getAllCardsForDeck(deckId) {
  const stmt = db.prepare(
    "SELECT id, question, answer, learned, deck_id AS deckId FROM cards WHERE deck_id = ?",
  );
  const getAll = stmt.all(deckId);
  return getAll;
  //throw new Error('Not implemented');
}

export function addCard(question, answer, deckId) {
  const stmt = db.prepare(
    "INSERT INTO cards (question, answer ,deck_id) VALUES (?, ?,?)",
  );
  const added_card = stmt.run(question, answer, deckId);
  return {
    id: added_card.lastInsertRowid,
    question,
    answer,
    learned: 0,
    deckId,
  };
  //throw new Error('Not implemented');
}

export function markCardLearned(cardId) {
  const stmt = db
    .prepare("UPDATE cards SET learned = 1 WHERE id = ?")
    .run(cardId);
  const updatedCard = db
    .prepare(
      "SELECT id, question, answer, learned, deck_id AS deckId FROM cards WHERE id = ?",
    )
    .get(cardId);
  return updatedCard ?? null;
}

export function deleteCard(cardId) {
  const stmt = db.prepare("DELETE FROM cards WHERE id = ?");
  const deleteCard = stmt.run(cardId);
  return deleteCard.changes > 0;
  //throw new Error('Not implemented');
}
