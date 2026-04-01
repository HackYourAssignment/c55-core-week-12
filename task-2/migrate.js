import fs from "fs";
import Database from "better-sqlite3";

const data = JSON.parse(fs.readFileSync("data/data.json", "utf-8"));

const db = new Database("data/flashcards.db");

for (const deck of data.decks) {
  db.prepare("INSERT INTO decks (id, name, description) VALUES (?, ?, ?)").run(
    deck.id,
    deck.name,
    deck.description,
  );

  console.log(`Added deck: ${deck.name}`);
}

// loop through every card in the JSON file
for (const card of data.cards) {
  const learned = card.learned ? 1 : 0;

  db.prepare(
    "INSERT INTO cards (id, question, answer, learned, deck_id) VALUES (?, ?, ?, ?, ?)",
  ).run(
    card.id, // the card id
    card.question, // the question
    card.answer, // the answer
    learned, // 1 or 0
    card.deckId, // which deck it belongs to
  );

  // tell us what is happening
  console.log(`Added card: ${card.question}`);
}

console.log("Migration done! All decks and cards are in the database.");
