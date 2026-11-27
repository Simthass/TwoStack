import assert from "node:assert/strict";
import test from "node:test";
import { NextRequest } from "next/server";
import { POST } from "../src/app/api/contact/route";
import { track } from "../src/lib/analytics";

const request = (data: unknown, origin = "https://twostack.lk") => new NextRequest("https://twostack.lk/api/contact", {
  method: "POST", headers: { "Content-Type": "application/json", origin }, body: JSON.stringify(data),
});
const valid = { name: "Test User", email: "test@example.com", message: "An example project brief for automated testing." };

test("contact validation, delivery handling and analytics isolation", async (t) => {
  const oldFetch = globalThis.fetch;
  const env = { RESEND_API_KEY: process.env.RESEND_API_KEY, CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL };
  try {
    globalThis.fetch = async () => { throw new Error("No network calls allowed in tests"); };
    await t.test("rejects an unrelated origin", async () => assert.equal((await POST(request(valid, "https://unrelated.example"))).status, 403));
    await t.test("rejects invalid data", async () => assert.equal((await POST(request({}))).status, 400));
    await t.test("rejects oversized bodies", async () => assert.equal((await POST(request({ message: "x".repeat(13000) }))).status, 413));
    await t.test("honeypot never sends email", async () => assert.equal((await POST(request({ ...valid, website: "spam" }))).status, 200));
    for (const key of Object.keys(env)) delete process.env[key];
    await t.test("missing delivery config never reports success", async () => assert.equal((await POST(request(valid))).status, 503));
    process.env.RESEND_API_KEY = "test-only";
    process.env.CONTACT_FROM_EMAIL = "test@example.com";
    process.env.CONTACT_TO_EMAIL = "inbox@example.com";
    await t.test("mock delivery receives the enquiry and has a timeout", async () => {
      let calls = 0;
      globalThis.fetch = async (_url, init) => {
        calls++;
        const body = JSON.parse(String(init?.body));
        assert.equal(body.reply_to, valid.email);
        assert.ok(body.text.includes(valid.message));
        assert.ok(init?.signal);
        return new Response('{"id":"mock"}', { status: 200 });
      };
      assert.equal((await POST(request(valid))).status, 200);
      assert.equal(calls, 1);
    });
    await t.test("provider errors never report success", async () => {
      globalThis.fetch = async () => new Response("error", { status: 500 });
      assert.equal((await POST(request(valid))).status, 502);
    });
    await t.test("network failures never report success", async () => {
      globalThis.fetch = async () => { throw new Error("offline"); };
      assert.equal((await POST(request(valid))).status, 502);
    });
    await t.test("analytics failure cannot break a successful submission", () => {
      const oldWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
      Object.defineProperty(globalThis, "window", { configurable: true, value: { plausible() { throw new Error("blocked"); } } });
      try { assert.doesNotThrow(() => track("contact_submit_success")); }
      finally { if (oldWindow) Object.defineProperty(globalThis, "window", oldWindow); else Reflect.deleteProperty(globalThis, "window"); }
    });
  } finally {
    globalThis.fetch = oldFetch;
    for (const [key, value] of Object.entries(env)) { if (value === undefined) delete process.env[key]; else process.env[key] = value; }
  }
});
