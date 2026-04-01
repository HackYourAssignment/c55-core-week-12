import Database from "better-sqlite3";
import fs from "fs";
import { join } from "path";


const filePath = join('data', 'data.json');
const jsonText = fs.readFileSync(filePath, 'utf-8');
const data = JSON.parse(jsonText);

const dbPath = join("data", "flashcards.db");
const db = new Database(dbPath);
//const db = new Database('flashcards.db');
const stmt = db.prepare("INSERT INTO decks (name, description) VALUES (? , ?)");
data.decks.forEach((deck) => {
  stmt.run(deck.name, deck.description);
});
const allDecks = db.prepare("SELECT * FROM decks").all();
console.log(allDecks);
const stmt_card = db.prepare(
  "INSERT INTO cards(question,answer,learned,deck_id) VALUES(?,?,?,?)",
);
data.cards.forEach((card) => {
  stmt_card.run(card.question, card.answer, card.learned ? 1 : 0, card.deckId);
});
const allCards = db.prepare("SELECT * FROM cards").all();
console.log(allCards);

db.close();
