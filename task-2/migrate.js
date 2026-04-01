import fs from 'node:fs';
import Database from 'better-sqlite3';

const data = fs.readFileSync('data/data.json', 'utf-8');
const content = JSON.parse(data);

const dataMigrate = new Database('data/flashcards.db');

const insertDecks = dataMigrate.prepare(`
  INSERT INTO decks (name, description)
  VALUES (@name, @description)
`);

for (const deck of content.decks) {
  insertDecks.run({
    name: deck.name,
    description: deck.description,
  });
}

const insertCards = dataMigrate.prepare(`
  INSERT INTO cards (question, answer, learned, deck_id)
  VALUES (@question, @answer, @learned, @deck_id)
`);

for (const card of content.cards) {
  insertCards.run({
    question: card.question,
    answer: card.answer,
    learned: card.learned ? 1 : 0,
    deck_id: card.deckId,
  });
}
