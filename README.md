# Open Grant & Bounty Navigator

An Open Agentic Web application compliant with the Worldwide Agentic Web MVP Specification (`cognizant-ai-labs/agentic-web`).

## Features
- Interactive catalog of verified, zero-cost USD opportunities (cash hackathons, open-source bounties, and security patch rewards).
- Client-side browser agent runtime (`runtime/`) with Bring-Your-Own-Key (BYOK) LLM configuration.
- Exposes deterministic page actions (`get_catalog_state`, `filter_opportunities`, `add_to_shortlist`, `generate_proposal_draft`).

## Local Run
```shell
python -m http.server 8090 --directory d:/Downloads/autonomous-business/projects/open-grant-navigator
```
Open `http://127.0.0.1:8090/`.
