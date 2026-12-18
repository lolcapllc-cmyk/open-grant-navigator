const OPPORTUNITIES = [
  {
    id: "open-agentic-web-2026",
    title: "Open Agentic Web Challenge",
    category: "Cash Hackathon",
    minUsd: 2000,
    maxUsd: 5000,
    payoutRail: "PayPal / Wire via Devpost",
    aiPermitted: true,
    stack: ["JavaScript", "HTML/CSS", "JSON"],
    deadline: "2027-01-11",
    url: "https://cognizant-agenticweb.devpost.com/",
    competition: "Medium",
    notes: "Build an open-web agentic site using JSON network specs + browser runtime. $10,000 total cash pool."
  },
  {
    id: "opire-oss-bounties",
    title: "Opire Open-Source Issue Bounties",
    category: "Paid OSS Issues",
    minUsd: 20,
    maxUsd: 1500,
    payoutRail: "Stripe Connect (No min threshold)",
    aiPermitted: true,
    stack: ["TypeScript", "Python", "Rust"],
    deadline: "Rolling",
    url: "https://app.opire.dev/home",
    competition: "Variable",
    notes: "0% contributor fee. Verify repo AI policy and open PR count before starting."
  },
  {
    id: "expensify-help-wanted",
    title: "Expensify/App Help Wanted Issues",
    category: "Corporate OSS Bounty",
    minUsd: 250,
    maxUsd: 500,
    payoutRail: "Upwork USD (7+ days post-deploy)",
    aiPermitted: true,
    stack: ["TypeScript", "React Native"],
    deadline: "Rolling",
    url: "https://github.com/Expensify/App/issues",
    competition: "Medium",
    notes: "Must submit a proposal and be assigned before opening a PR."
  },
  {
    id: "google-patch-rewards",
    title: "Google Open Source Patch Rewards",
    category: "Security Hardening",
    minUsd: 500,
    maxUsd: 15000,
    payoutRail: "Google Payments / Bugcrowd",
    aiPermitted: true,
    stack: ["C", "C++", "Security"],
    deadline: "Rolling",
    url: "https://bughunters.google.com/open-source-security/patch-rewards",
    competition: "High",
    notes: "Proactive security hardening PRs in Tier-1 parsers (libjpeg-turbo, libpng, zlib, protobuf)."
  },
  {
    id: "cloud9-jetbrains-2026",
    title: "Cloud9 x JetBrains Sky's The Limit",
    category: "Cash Hackathon",
    minUsd: 1000,
    maxUsd: 6000,
    payoutRail: "PayPal / Wire via Devpost",
    aiPermitted: true,
    stack: ["Python", "TypeScript", "Java"],
    deadline: "2027-01-12",
    url: "https://cloud9.devpost.com/",
    competition: "Medium",
    notes: "$25,000 cash pool including $1,000 Best AI-Powered Workflow Story bonus."
  },
  {
    id: "twilio-voice-ai-2026",
    title: "Twilio Voice AI Hackathon",
    category: "Cash Hackathon",
    minUsd: 1500,
    maxUsd: 7500,
    payoutRail: "PayPal / Wire via Devpost",
    aiPermitted: true,
    stack: ["Python", "Node.js", "Voice AI"],
    deadline: "2027-01-25",
    url: "https://twilio.devpost.com/",
    competition: "Medium",
    notes: "$30,000 cash pool. Requires free $25 Twilio promo code for Conversation Relay."
  }
];

export class App {
  static page = new App();

  constructor() {
    this.opportunities = OPPORTUNITIES.map((o) => ({ ...o }));
    this.shortlist = [];
    this.drafts = [];
    this.activeFilter = { minUsd: 0, category: "ALL", stack: "" };
  }

  catalogIds() {
    return this.opportunities.map((o) => o.id);
  }

  getState() {
    return {
      totalOpportunities: this.opportunities.length,
      activeFilter: { ...this.activeFilter },
      opportunities: this.filterOpportunities(this.activeFilter).items,
      shortlist: [...this.shortlist],
      draftsCount: this.drafts.length
    };
  }

  filterOpportunities({ minUsd = 0, category = "ALL", stack = "" } = {}) {
    const min = Number(minUsd) || 0;
    const cat = String(category || "ALL").trim();
    const stk = String(stack || "").trim().toLowerCase();

    this.activeFilter = { minUsd: min, category: cat, stack: stk };
    const items = this.opportunities.filter((o) => {
      if (o.maxUsd < min) return false;
      if (cat !== "ALL" && o.category.toLowerCase() !== cat.toLowerCase()) return false;
      if (stk && !o.stack.some((s) => s.toLowerCase().includes(stk))) return false;
      return true;
    });
    if (typeof document !== "undefined") this.render();
    return { ok: true, count: items.length, items };
  }

  addToShortlist(id) {
    const found = this.opportunities.find((o) => o.id === id);
    if (!found) {
      return { ok: false, reason: `Unknown opportunity id '${id}'.`, field: "id" };
    }
    if (!this.shortlist.some((s) => s.id === id)) {
      this.shortlist.push({ ...found, addedAt: new Date().toISOString() });
    }
    if (typeof document !== "undefined") this.render();
    return { ok: true, shortlistCount: this.shortlist.length, shortlist: [...this.shortlist] };
  }

  generateProposalDraft({ id, applicantNotes = "" } = {}) {
    const found = this.opportunities.find((o) => o.id === id);
    if (!found) {
      return { ok: false, reason: `Unknown opportunity id '${id}'.`, field: "id" };
    }
    const draft = {
      id: found.id,
      title: found.title,
      payoutRail: found.payoutRail,
      deadline: found.deadline,
      checklist: [
        `Verify eligibility & official rules at ${found.url}`,
        `Confirm zero-cost tooling for stack: ${found.stack.join(", ")}`,
        `Prepare reproducible test suite and clear documentation`,
        `Ensure payout account (${found.payoutRail}) is verified`
      ],
      notes: String(applicantNotes || "").trim() || "Autonomous AI-assisted execution with human verification."
    };
    this.drafts.push(draft);
    if (typeof document !== "undefined") this.render();
    return { ok: true, draft };
  }

  render() {
    const listEl = document.querySelector("#opportunity-list");
    const shortlistEl = document.querySelector("#shortlist-panel");
    const draftEl = document.querySelector("#draft-panel");
    if (!listEl || !shortlistEl || !draftEl) return;

    const { items } = this.filterOpportunitiesWithoutRender(this.activeFilter);
    listEl.innerHTML = items.length
      ? items
          .map(
            (o) => `
        <article class="card">
          <div class="card-head">
            <span class="badge">${o.category}</span>
            <span class="reward">$${o.minUsd.toLocaleString()}–$${o.maxUsd.toLocaleString()} USD</span>
          </div>
          <h3>${o.title}</h3>
          <p class="meta"><strong>Payout:</strong> ${o.payoutRail} · <strong>Deadline:</strong> ${o.deadline}</p>
          <p class="meta"><strong>Stack:</strong> ${o.stack.join(", ")} · <strong>AI Permitted:</strong> ${o.aiPermitted ? "Yes" : "No"}</p>
          <p class="notes">${o.notes}</p>
          <div class="card-actions">
            <a href="${o.url}" target="_blank" rel="noopener noreferrer" class="btn-link">Official Page</a>
            <button type="button" data-shortlist="${o.id}">Add to Shortlist</button>
            <button type="button" data-draft="${o.id}" class="btn-secondary">Build Checklist</button>
          </div>
        </article>`
          )
          .join("")
      : `<p class="empty">No opportunities match the current filter.</p>`;

    shortlistEl.innerHTML = this.shortlist.length
      ? this.shortlist
          .map(
            (s) =>
              `<li><strong>${s.title}</strong> ($${s.minUsd.toLocaleString()}+ USD) — <span>${s.payoutRail}</span></li>`
          )
          .join("")
      : `<li class="empty">No opportunities shortlisted yet.</li>`;

    draftEl.innerHTML = this.drafts.length
      ? this.drafts
          .slice(-3)
          .reverse()
          .map(
            (d) => `
        <div class="draft-box">
          <strong>${d.title}</strong> (${d.deadline})
          <ul>${d.checklist.map((c) => `<li>${c}</li>`).join("")}</ul>
          <p class="notes">Notes: ${d.notes}</p>
        </div>`
          )
          .join("")
      : `<p class="empty">Click "Build Checklist" on any opportunity or ask the AI assistant.</p>`;
  }

  filterOpportunitiesWithoutRender({ minUsd = 0, category = "ALL", stack = "" } = {}) {
    const min = Number(minUsd) || 0;
    const cat = String(category || "ALL").trim();
    const stk = String(stack || "").trim().toLowerCase();
    const items = this.opportunities.filter((o) => {
      if (o.maxUsd < min) return false;
      if (cat !== "ALL" && o.category.toLowerCase() !== cat.toLowerCase()) return false;
      if (stk && !o.stack.some((s) => s.toLowerCase().includes(stk))) return false;
      return true;
    });
    return { items };
  }

  mountDom() {
    if (typeof document === "undefined") return;
    const catSel = document.querySelector("#filter-category");
    const minInput = document.querySelector("#filter-min-usd");
    const stackInput = document.querySelector("#filter-stack");
    const applyFilter = () => {
      this.filterOpportunities({
        category: catSel ? catSel.value : "ALL",
        minUsd: minInput ? Number(minInput.value || 0) : 0,
        stack: stackInput ? stackInput.value : ""
      });
    };
    if (catSel) catSel.addEventListener("change", applyFilter);
    if (minInput) minInput.addEventListener("input", applyFilter);
    if (stackInput) stackInput.addEventListener("input", applyFilter);

    document.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button");
      if (!btn) return;
      if (btn.dataset.shortlist) this.addToShortlist(btn.dataset.shortlist);
      if (btn.dataset.draft) this.generateProposalDraft({ id: btn.dataset.draft });
    });

    this.render();
  }
}

if (typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => App.page.mountDom());
}
