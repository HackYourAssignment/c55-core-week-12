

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
  return db.prepare("SELECT * FROM decks").all();
}

export function getDeckById(id) {
  const deck = db.prepare("SELECT * FROM decks WHERE id = ?").get(id);
  return deck ?? null; // match storage.js behavior
}

export function addDeck(name, description) {
  const info = db
    .prepare("INSERT INTO decks (name, description) VALUES (?, ?)")
    .run(name, description);

  return { id: info.lastInsertRowid, name, description };
}

export function deleteDeck(deckId) {
  const info = db.prepare("DELETE FROM decks WHERE id = ?").run(deckId);
  return info.changes > 0;
}

// ----------------------------------------------------------------
// Cards
// ----------------------------------------------------------------

export function getAllCardsForDeck(deckId) {
  const cards = db
    .prepare(`
      SELECT id, question, answer, learned, deck_id AS deckId
      FROM cards
      WHERE deck_id = ?
    `)
    .all(deckId);

 
  return cards.map(c => ({ ...c, learned: Boolean(c.learned) }));
}

export function addCard(question, answer, deckId) {
  const info = db
    .prepare(`
      INSERT INTO cards (question, answer, deck_id)
      VALUES (?, ?, ?)
    `)
    .run(question, answer, deckId); 

  const card = db
    .prepare(`
      SELECT id, question, answer, learned, deck_id AS deckId
      FROM cards
      WHERE id = ?
    `)
    .get(info.lastInsertRowid);

  card.learned = Boolean(card.learned);
  return card;
}

export function markCardLearned(cardId) {
  const info = db.prepare("UPDATE cards SET learned = 1 WHERE id = ?").run(cardId);

  if (info.changes === 0) return null;

  const card = db
    .prepare(`
      SELECT id, question, answer, learned, deck_id AS deckId
      FROM cards
      WHERE id = ?
    `)
    .get(cardId);

  card.learned = true;
  return card;
}

export function deleteCard(cardId) {
  const info = db.prepare("DELETE FROM cards WHERE id = ?").run(cardId);
  return info.changes > 0;
}