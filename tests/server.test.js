// tests/server.test.js
import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../server.js";

describe("GET /", () => {
  it("returns 200 with hello payload", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, message: "Hello from Node!" });
  });
});
