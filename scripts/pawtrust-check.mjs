import { pawtrustGuard } from "../src/pawtrust.mjs";
import assert from "node:assert/strict";

assert.equal(pawtrustGuard({ id: "a", value: 5, limit: 10 }).ok, true);
assert.equal(pawtrustGuard({ id: "a", value: 11, limit: 10 }).ok, false);
console.log("PawTrust guard OK");
