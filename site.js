import { ChatFollow } from "./chat-follow.js";

export class AssistantMount {
  static GREETING =
    "I can help you filter verified USD open-source bounties, patch rewards, and cash hackathons, add targets to your shortlist, and generate submission checklists.";

  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;
    try {
      const { boot } = await import("./runtime/index.js");
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href
      });
      AssistantMount.engine = booted.engine;
      ChatFollow.start(document.querySelector("#agent-app"));
      const needsKey = Boolean(
        booted.engine &&
          booted.engine.needsByokKey &&
          booted.engine.needsByokKey()
      );
      if (status) {
        status.textContent = needsKey
          ? "Assistant needs your AI provider key. Add it in AI model settings below."
          : "Assistant connected to this page.";
      }
      if (!needsKey && booted.engine && booted.engine.addAssistantMessage) {
        booted.engine.addAssistantMessage(AssistantMount.GREETING);
      }
      return booted.engine;
    } catch (error) {
      if (status) {
        status.textContent =
          "The assistant could not load. You can still filter and shortlist opportunities directly.";
      }
      console.error("Assistant startup failed", error);
      return null;
    }
  }
}

if (typeof document !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => AssistantMount.start());
}
