import assert from "node:assert/strict";
import { App } from "../script.js";
import { registerSiteActions } from "../site-actions.js";

const registered = new Map();
registerSiteActions({
  register(def) {
    registered.set(def.name, def);
  }
});

assert.equal(registered.size, 4, "Should register all 4 site actions");

const initial = registered.get("get_catalog_state").execute();
assert.ok(initial.totalOpportunities >= 6, "Should have at least 6 opportunities");

const filtered = registered.get("filter_opportunities").execute({
  minUsd: 2000,
  category: "Cash Hackathon",
  stack: "JavaScript"
});
assert.equal(filtered.ok, true);
assert.ok(filtered.items.some((i) => i.id === "open-agentic-web-2026"));

const shortlisted = registered.get("add_to_shortlist").execute({ id: "open-agentic-web-2026" });
assert.equal(shortlisted.ok, true);
assert.equal(shortlisted.shortlistCount, 1);

const badShortlist = registered.get("add_to_shortlist").execute({ id: "non-existent" });
assert.equal(badShortlist.ok, false);

const draft = registered.get("generate_proposal_draft").execute({
  id: "open-agentic-web-2026",
  applicantNotes: "Conforms to agentic-web MVP spec."
});
assert.equal(draft.ok, true);
assert.ok(draft.draft.checklist.length >= 4);

console.log("ALL TESTS PASSED:", {
  actions: [...registered.keys()],
  filteredCount: filtered.count,
  shortlistCount: shortlisted.shortlistCount
});
