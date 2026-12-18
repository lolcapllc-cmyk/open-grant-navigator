import { App } from "./script.js";

class SiteActions {
  static registerActions(actions) {
    actions.register({
      name: "get_catalog_state",
      description:
        "Read all verified USD opportunities, active filters, current shortlist, and generated proposal checklists. Always call this before answering.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: () => App.page.getState()
    });

    actions.register({
      name: "filter_opportunities",
      description:
        "Filter visible opportunities by minimum USD reward, category ('ALL', 'Cash Hackathon', 'Paid OSS Issues', 'Corporate OSS Bounty', 'Security Hardening'), or tech stack keyword.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          minUsd: { type: "number", minimum: 0 },
          category: { type: "string" },
          stack: { type: "string" }
        }
      },
      execute: (args) => App.page.filterOpportunities(args || {})
    });

    actions.register({
      name: "add_to_shortlist",
      description:
        "Add a verified opportunity by its id (from website_get_catalog_state) to the user's shortlist.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: {
            type: "string",
            enum: App.page.catalogIds(),
            description: "Opportunity id from website_get_catalog_state."
          }
        }
      },
      execute: ({ id }) => App.page.addToShortlist(id)
    });

    actions.register({
      name: "generate_proposal_draft",
      description:
        "Generate an actionable submission checklist and proposal draft for a verified opportunity id.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: {
            type: "string",
            enum: App.page.catalogIds(),
            description: "Opportunity id from website_get_catalog_state."
          },
          applicantNotes: {
            type: "string",
            description: "Optional notes on the planned implementation."
          }
        }
      },
      execute: (args) => App.page.generateProposalDraft(args)
    });
  }
}

export function registerSiteActions(actions) {
  SiteActions.registerActions(actions);
}
