import fs from 'fs';
import Database from 'better-sqlite3';

const data = JSON.parse(fs.readFileSync('data/data.json', 'utf-8'));
const db = new Database('data/flashcards.db');

for (const deck of data.decks) {
    db.prepare('INSERT INTO decks (name, description) VALUES (@name, @description)')
      .run({
        name: deck.name,
        description: deck.description
      });
}

for (const card of data.cards) {
    db.prepare('INSERT INTO cards (question, answer, learned, deck_id) VALUES (@question, @answer, @learned, @deck_id)')
      .run({
        question: card.question,
        answer: card.answer,
        learned: card.learned ? 1 : 0,
        deck_id: card.deckId
      });
}

db.close();