import assert from "node:assert/strict";
import test from "node:test";
import { addSubscriber, confirmToken, readToken, sendConfirmation, sendEnquiry, signupOpen } from "./newsletter.ts";

test("signup stays closed until both settings exist", () => {
  delete process.env.RESEND_API_KEY;
  assert.equal(signupOpen(), false);
});

test("a confirmation link cannot be forged, altered or used late", () => {
  process.env.RESEND_API_KEY = "test-key";
  const token = confirmToken("a@example.com", 0);
  assert.equal(readToken(token, 0), "a@example.com");
  const other = `${Buffer.from("b@example.com").toString("base64url")}.${token.split(".").slice(1).join(".")}`;
  assert.equal(readToken(other, 0), null);
  assert.equal(readToken("nonsense", 0), null);
  assert.equal(readToken(token, 4 * 86_400_000), null);
});

test("calls Resend without touching the network", async () => {
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push([options.method, new URL(url).pathname, options.headers["Idempotency-Key"]]);
    return { ok: true, status: 200 };
  };
  assert.equal(await sendConfirmation("a@example.com"), true);
  assert.equal(await sendConfirmation("a@example.com"), true);
  assert.equal(calls[0][2], calls[1][2], "same day, same key, one email");
  assert.equal(await addSubscriber("a@example.com"), true);
  assert.deepEqual(calls.slice(2).map((c) => c.slice(0, 2)), [["POST", "/contacts"], ["PATCH", "/contacts/a%40example.com"]]);
});

test("an enquiry goes to our inbox, replies go to the sender, and nothing is HTML", async () => {
  let sent;
  globalThis.fetch = async (_url, options) => {
    sent = JSON.parse(options.body);
    return { ok: true, status: 200 };
  };
  assert.equal(await sendEnquiry({ email: "a@example.com", making: "<b>app</b>", for: "", stuck: "" }), true);
  assert.deepEqual([sent.to, sent.reply_to, sent.html], ["support@bytecraft.cc", "a@example.com", undefined]);
});
