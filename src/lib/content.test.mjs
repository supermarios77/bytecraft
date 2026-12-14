import assert from "node:assert/strict";
import test from "node:test";
import { getSideQuests, getNotes, getProjects } from "./content.ts";
import { signupError } from "./signup.ts";

test("drafts stay out of production", () => {
  process.env.NODE_ENV = "production";
  assert.ok(getNotes().every((n) => !n.draft));
  assert.ok(getSideQuests().every((e) => !e.draft));
  assert.ok(getProjects().every((p) => !p.draft && !(p.draftStory && p.body)));
});

test("drafts show in development", () => {
  process.env.NODE_ENV = "development";
  assert.ok(getNotes().some((n) => n.draft));
});

test("signup validation", () => {
  assert.equal(signupError("you@example.com"), null);
  assert.match(signupError("you@example").message, /\.com/);
  for (const bad of ["", "you", "@example.com", "a b@example.com"]) {
    assert.equal(signupError(bad).field, "email", bad);
  }
});
