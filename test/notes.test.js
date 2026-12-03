import { test, after, before } from "node:test";
import assert from "node:assert/strict";
import { pool, migrate, addNote } from "../src/db.js";
import * as db from "../src/db.js";
before(async () => { await migrate(); await pool.query("truncate notes restart identity"); });
after(() => pool.end());
test("adds a note", async () => { assert.equal(await addNote("hi"), 1); });
test("searchNotes finds notes by word, newest first, case-insensitive", async () => {
  await addNote("Buy milk"); await addNote("call mom"); await addNote("MILK the cow");
  assert.equal(typeof db.searchNotes, "function", "searchNotes is missing");
  const found = await db.searchNotes("milk");
  assert.deepEqual(found.map((n) => n.body), ["MILK the cow", "Buy milk"]);
});
test("searchNotes rejects an empty word", async () => {
  await assert.rejects(() => db.searchNotes("  "), /empty/);
});
