import fs from "fs";
import sqlite3 from "sqlite3"; 

const data = JSON.parse(
  fs.readFileSync("./data/data.json", "utf-8")
);

const db = new sqlite3.Database("./data/flashcards.db");

db.run("PRAGMA foreign_keys = ON");

data.decks.forEach((deck) => {
  db.run(
    `INSERT INTO decks (id, name, description) VALUES (?, ?, ?)`,
    [deck.id, deck.name, deck.description]
  );
});


data.cards.forEach((card) => {
  db.run(
    `INSERT INTO cards (id, question, answer, learned, deck_id)
     VALUES (?, ?, ?, ?, ?)`,
    [
      card.id,
      card.question,
      card.answer,
      card.learned ? 1 : 0,
      card.deckId
    ]
  );
});
 
db.close();
