import { mockTemplatesMetadata } from '@/data/templates-metadata';
import type { TemplateMetadata } from '@/data/templates-metadata';
import { loadTemplateSchema } from '@/data/templates-schemas';
import type { NodeSchema } from '@/store/builder';

class TemplateRegistryService {
  private registry: Map<string, TemplateMetadata> = new Map();
  private schemaLoaders: Map<string, () => Promise<NodeSchema[]>> = new Map();
  private schemaCache: Map<string, NodeSchema[]> = new Map();

  constructor() {
    // Register initial default SaaS templates
    mockTemplatesMetadata.forEach((meta) => {
      this.register(meta, () => loadTemplateSchema(meta.id));
    });
  }

  /**
   * Registers a template metadata and its dynamic schema loader.
   * This structure is fully open for future AI-generated template hydrations!
   */
  public register(
    metadata: TemplateMetadata,
    schemaLoader: () => Promise<NodeSchema[]>
  ) {
    this.registry.set(metadata.id, metadata);
    this.schemaLoaders.set(metadata.id, schemaLoader);
  }

  /**
   * Retrieves a template's metadata by its ID.
   */
  public get(id: string): TemplateMetadata | undefined {
    return this.registry.get(id);
  }

  /**
   * Retrieves all registered template metadata.
   */
  public getAll(): TemplateMetadata[] {
    return Array.from(this.registry.values());
  }

  /**
   * Asynchronously loads a template's schema layout, caching the output
   * to speed up subsequent previews or canvas loads.
   */
  public async loadSchema(id: string): Promise<NodeSchema[]> {
    if (this.schemaCache.has(id)) {
      return this.schemaCache.get(id)!;
    }

    const loader = this.schemaLoaders.get(id);
    if (!loader) {
      throw new Error(`Template schema loader not configured for ID: ${id}`);
    }

    const schema = await loader();
    this.schemaCache.set(id, schema);
    return schema;
  }

  /**
   * Recommends related templates in matching categories or sharing tags.
   */
  public getRelated(id: string, limit = 3): TemplateMetadata[] {
    const current = this.get(id);
    if (!current) return [];

    return this.getAll()
      .filter(
        (t) =>
          t.id !== id &&
          (t.category === current.category ||
            t.tags.some((tag) => current.tags.includes(tag)))
      )
      .slice(0, limit);
  }
}

export const templateRegistry = new TemplateRegistryService();
export default templateRegistry;
