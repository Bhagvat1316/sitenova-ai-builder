import type { NodeSchema } from '@/store/builder';
import { aiService } from '@/services/ai.service';

export interface GenerationParams {
  prompt: string;
  businessType: string;
  style: string;
  palette: string;
  typography: string;
}

// Preset color scheme lookup mapped from palette selections
const GRADIENTS: Record<string, string> = {
  aurora: 'from-slate-950 via-slate-900 to-violet-950/30',
  indigo: 'from-slate-950 via-slate-900 to-blue-950/20',
  cyberpunk: 'from-slate-950 via-emerald-950/15 to-slate-950',
  crimson: 'from-slate-950 via-rose-950/15 to-slate-950',
};

// Analytics Hooks Logger
class AIAnalytics {
  static logGenerationStart(params: GenerationParams) {
    console.info(`[AI Analytics] Generation Started: ${params.businessType} | ${params.style}`);
  }
  static logGenerationSuccess(durationMs: number, schemaSize: number) {
    console.info(`[AI Analytics] Generation Success: ${schemaSize} nodes generated in ${durationMs}ms`);
  }
  static logGenerationFailure(durationMs: number, error: any) {
    console.error(`[AI Analytics] Generation Failed after ${durationMs}ms:`, error);
  }
}

class AIEngineService {
  // Streaming partial schema merger (Future architecture support)
  public mergePartialChunk(existing: NodeSchema[], chunk: any): NodeSchema[] {
    // Placeholder for future SSE progressive chunk rendering logic
    return [...existing, ...chunk];
  }

  // Deep schema sanitization
  private sanitizeSchema(rawSchema: any, depth = 0): NodeSchema[] {
    if (depth > 10) return []; // Maximum nested depth protection
    if (!Array.isArray(rawSchema)) return [];

    const allowedComponents = ['HeroSection', 'FeaturesSection', 'TestimonialsSection', 'CTASection'];

    return rawSchema.reduce((acc: NodeSchema[], node: any) => {
      // Reject unknown types
      if (!node.type || !allowedComponents.includes(node.type)) return acc;
      
      // Enforce valid string IDs
      if (typeof node.id !== 'string') {
        node.id = `${node.type.toLowerCase()}-${Math.random().toString(36).substring(5)}`;
      }

      // Safe prop extraction
      const safeProps: Record<string, any> = {};
      if (node.props && typeof node.props === 'object') {
        // Strip out function bindings or potentially unsafe payloads
        for (const [key, value] of Object.entries(node.props)) {
          if (typeof value !== 'function' && typeof value !== 'symbol') {
            safeProps[key] = value;
          }
        }
      }

      acc.push({
        id: node.id,
        type: node.type,
        props: safeProps,
      } as NodeSchema);

      return acc;
    }, []);
  }

  /**
   * Generates a fully structure-decoupled site layout schema based on prompt parameter keywords.
   * In production, this can call external AI model APIs to stream JSON responses.
   */
  public async generateLayout(params: GenerationParams, signal?: AbortSignal): Promise<NodeSchema[]> {
    const startTime = Date.now();
    AIAnalytics.logGenerationStart(params);
    
    try {
      // 1. Execute live API call to AI endpoint
      const responsePayload = await aiService.generateSite(
        params.prompt, 
        params, 
        { signal }
      );
      
      // 2. Validate payload structure
      if (!responsePayload || !Array.isArray(responsePayload.schema)) {
        throw new Error('AI API returned malformed or non-array payload structure.');
      }
      
      // 3. Sanitize the payload deeply
      const sanitizedSchema = this.sanitizeSchema(responsePayload.schema);
      if (sanitizedSchema.length === 0) {
        throw new Error('Schema sanitization rejected all nodes.');
      }
      
      const durationMs = Date.now() - startTime;
      AIAnalytics.logGenerationSuccess(durationMs, sanitizedSchema.length);
      return sanitizedSchema;
      
    } catch (error: any) {
      const durationMs = Date.now() - startTime;
      
      if (error?.name === 'CanceledError') {
         console.warn('[AI Engine] Generation was cancelled by user via AbortController.');
         throw error;
      }
      
      AIAnalytics.logGenerationFailure(durationMs, error);
      
      // 4. Recovery: Fallback to starter template if AI completely fails
      console.warn('[AI Recovery] Invoking starter template fallback due to generation failure.');
      return this.getFallbackTemplate(params);
    }
  }

  // Fallback starter template system
  private getFallbackTemplate(params: GenerationParams): NodeSchema[] {
    const bgGradient = GRADIENTS[params.palette] || GRADIENTS.aurora;
    const align = params.style === 'brutalist' ? 'left' : 'center';

    return [
      {
        id: `hero-${Math.random().toString(36).substring(5)}`,
        type: 'HeroSection',
        props: {
          title: params.prompt || 'Elevate Your Vision',
          subtitle: 'The AI generation degraded due to a timeout, so we built this highly customizable starter template for your niche instantly.',
          ctaText: 'Start Editing',
          ctaLink: '#features',
          align,
          paddingY: 'py-24',
          bgGradient,
          textColor: 'text-slate-100',
        },
      },
      {
        id: `features-${Math.random().toString(36).substring(5)}`,
        type: 'FeaturesSection',
        props: {
          title: 'Built-in Capabilities',
          subtitle: 'Optimized modules responsive out of the box.',
          paddingY: 'py-20',
          bgGradient: 'from-slate-950 to-slate-900',
          features: [
            { title: 'Safe Recovery', description: 'This template was safely loaded after the AI failed to respond.', icon: 'Shield' },
            { title: 'Fully Editable', description: 'Drag-and-drop sortable structures instantly on our layout canvas.', icon: 'Layers' },
          ],
        },
      }
    ];
  }
}

export const aiEngine = new AIEngineService();
export default aiEngine;
