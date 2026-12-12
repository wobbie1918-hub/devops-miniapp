import test from "node:test";
import assert from "node:assert/strict";
import { isValidMessage } from "../src/message.js";

test("elfogad egy érvényes üzenetet", () => {
  assert.equal(isValidMessage("Szia!"), true);
});

test("elutasítja az üres vagy csak szóközös üzenetet", () => {
  assert.equal(isValidMessage(""), false);
  assert.equal(isValidMessage("   "), false);
});

test("elutasítja a 120 karakternél hosszabb üzenetet", () => {
  assert.equal(isValidMessage("a".repeat(121)), false);
});

test("elfogadja a pontosan 120 karakteres üzenetet", () => {
  assert.equal(isValidMessage("a".repeat(120)), true);
});
