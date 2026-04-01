import fs from 'fs';
import Database from 'better-sqlite3';

// Read data/data.json
const raw = fs.readFileSync('./data/data.json', 'utf8');
const data = JSON.parse(raw);

// Open data/flashcards.db
const db = new Database('./data/flashcards.db');

// Prepare insert statements
const insertDeck = db.prepare(`
  INSERT INTO decks (name, description)
  VALUES (?, ?)
`);

const insertCard = db.prepare(`
  INSERT INTO cards (question, answer, learned, deck_id)
  VALUES (?, ?, ?, ?)
`);

//Insert decks
const deckIdMap = {};

for (const deck of data.decks) {
  const result = insertDeck.run(deck.name, deck.description);
  deckIdMap[deck.id] = result.lastInsertRowid;
}

//Insert cards
for (const card of data.cards) {
  insertCard.run(card.question, card.answer, card.learned ? 1 : 0, deckIdMap[card.deckId]);
}

console.log('Migration complete!');
