import { z } from "zod";
import { gameGuideRetriever } from "../../tools";
import { safeErrorMessage } from "../util/safeErrorMessage";

const searchGuidesSchema = z.object({
  query: z.string().min(2),
  maxResults: z.number().int().min(1).max(50).default(6),
  namespace: z.string().default("gaming"),
});

export default {
  method: "POST" as const,
  path: "/searchGuides",
  handler: async (req: any) => {
    try {
      const parsed = searchGuidesSchema.parse(req.body);
      const result = await gameGuideRetriever.execute(parsed);
      
      return {
        success: true,
        query: parsed.query,
        namespace: parsed.namespace,
        results: result.results || [],
        sources: result.sources || [],
        info: result.info,
        error: result.error
      };
    } catch (e: any) {
      console.error("[searchGuides] Error:", e);
      return {
        success: false,
        error: safeErrorMessage(e),
        details: e.issues ? e.issues : undefined
      };
    }
  },
};