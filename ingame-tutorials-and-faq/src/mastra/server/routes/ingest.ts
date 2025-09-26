import { z } from "zod";
import { ingestGameGuides } from "../../tools";
import { safeErrorMessage } from "../util/safeErrorMessage";

const ingestSchema = z.object({
  sources: z.array(z.string()).min(0).default([]),
  files: z.array(z.string()).min(0).default([]),
  namespace: z.string().default("gaming"),
  allowInsecureTLS: z.boolean().default(false),
}).refine(d => (d.sources?.length ?? 0) + (d.files?.length ?? 0) > 0, {
  message: "Provide at least one entry in `sources` or `files`."
});

export default {
  method: "POST" as const,
  path: "/ingest",
  handler: async (req: any) => {
    try {
      const parsed = ingestSchema.parse(req.body);
      const result = await ingestGameGuides.execute({ context: parsed });
      
      return {
        success: true,
        message: `Successfully processed ${result.written.length} items`,
        data: result.written,
        namespace: parsed.namespace
      };
    } catch (e: any) {
      console.error("[ingest] Error:", e);
      return {
        success: false,
        error: safeErrorMessage(e),
        details: e.issues ? e.issues : undefined
      };
    }
  },
};