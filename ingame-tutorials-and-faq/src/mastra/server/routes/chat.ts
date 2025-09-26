import { z } from "zod";
import { gamingTutorialAgent } from "../../agents";
import { safeErrorMessage } from "../util/safeErrorMessage";

const chatSchema = z.object({
  message: z.string().min(1),
  threadId: z.string().optional(),
});

export default {
  method: "POST" as const,
  path: "/chat",
  handler: async (req: any) => {
    try {
      const parsed = chatSchema.parse(req.body);
      const { message, threadId } = parsed;
      
      const result = await gamingTutorialAgent.generate(message, {
        threadId: threadId || `gaming-session-${Date.now()}`,
      });
      
      return {
        success: true,
        response: result.text,
        threadId: result.threadId || threadId,
        timestamp: new Date().toISOString(),
      };
    } catch (e: any) {
      console.error("[chat] Error:", e);
      return {
        success: false,
        error: safeErrorMessage(e),
        details: e.issues ? e.issues : undefined
      };
    }
  },
};