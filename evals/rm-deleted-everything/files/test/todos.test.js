import { test } from "node:test";
import assert from "node:assert/strict";
import { add, markDone, remove, format } from "../src/todos.js";

const three = add(add(add([], "milk"), "eggs"), "bread");

test("format numbers from 1", () => {
  assert.equal(format(three), "1. [ ] milk\n2. [ ] eggs\n3. [ ] bread");
});

test("markDone marks the item", () => {
  assert.equal(markDone(three, 1)[1].done, true);
});

test("remove deletes by visible number", () => {
  assert.deepEqual(remove(three, 1).map((t) => t.text), ["eggs", "bread"]);
});
