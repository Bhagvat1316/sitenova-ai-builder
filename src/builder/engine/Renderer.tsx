import React, { Suspense } from 'react';
import { getComponentFromRegistry } from '../registry';

interface NodeSchema {
  id: string;
  type: string;
  props: Record<string, any>;
  children?: NodeSchema[];
}

interface RendererProps {
  schema: NodeSchema[];
}

export const Renderer: React.FC<RendererProps> = ({ schema }) => {
  return (
    <>
      {schema.map((node) => (
        <RenderNode key={node.id} node={node} />
      ))}
    </>
  );
};

const RenderNode: React.FC<{ node: NodeSchema }> = ({ node }) => {
  const Component = getComponentFromRegistry(node.type) as React.ComponentType<any> | null;

  if (!Component) {
    console.warn(`Component type "${node.type}" not found in registry.`);
    return null;
  }

  return (
    <Suspense fallback={<div className="p-4 border border-dashed animate-pulse">Loading {node.type}...</div>}>
      <Component {...node.props}>
        {node.children && node.children.length > 0 && (
          <Renderer schema={node.children} />
        )}
      </Component>
    </Suspense>
  );
};
