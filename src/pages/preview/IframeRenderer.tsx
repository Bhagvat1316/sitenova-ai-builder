import { useState, useEffect, Suspense, memo } from 'react';
import type { NodeSchema } from '@/store/builder';
import { getComponentFromRegistry } from '@/builder/registry';
import ErrorBoundary from '@/app/router/ErrorBoundary';
import type { IframeMessage } from '@/features/preview/useIframeSync';

// Memoize individual section rendering
const MemoizedSection = memo(({ node }: { node: NodeSchema }) => {
  const Component = getComponentFromRegistry(node.type);
  if (!Component) {
    return (
      <div className="p-6 bg-red-500/10 text-red-500 text-xs font-bold text-center border-y border-red-500/20">
        Unregistered Component: {node.type}
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="p-12 border border-dashed border-slate-200 animate-pulse text-center text-xs text-slate-500 bg-slate-50">
          Mounting {node.type}...
        </div>
      }
    >
      <Component {...node.props} />
    </Suspense>
  );
});
MemoizedSection.displayName = 'MemoizedSection';

export default function IframeRenderer() {
  const [schema, setSchema] = useState<NodeSchema[]>([]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Validate origin to match the parent window
      if (event.origin !== window.location.origin) return;

      const data = event.data as IframeMessage;
      if (!data || !data.type) return;

      if (data.type === 'SYNC_SCHEMA') {
        if (Array.isArray(data.payload)) {
          setSchema(data.payload);
        }
      } else if (data.type === 'PATCH_SCHEMA') {
        if (Array.isArray(data.payload)) {
          // Surgically apply patches by matching node IDs
          setSchema(prev => {
            const newSchema = [...prev];
            data.payload.forEach((patchedNode: NodeSchema) => {
              const idx = newSchema.findIndex(n => n.id === patchedNode.id);
              if (idx !== -1) {
                newSchema[idx] = patchedNode;
              }
            });
            return newSchema;
          });
        }
      }
    };

    window.addEventListener('message', handleMessage);

    // Blast ready event to parent window
    if (window.parent) {
      window.parent.postMessage({ type: 'IFRAME_READY' } as IframeMessage, window.location.origin);
    }

    return () => window.removeEventListener('message', handleMessage);
  }, []);

  if (schema.length === 0) {
    return (
      <div className="flex h-screen w-screen items-center justify-center p-12 text-slate-500 font-medium text-sm bg-white">
        Awaiting schema synchronization...
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Outer boundary protects the overall renderer map */}
      <ErrorBoundary>
        <div className="flex flex-col min-h-full">
          {schema.map((node) => (
            /* Inner boundary protects individual dynamic sections from crashing the whole iframe */
            <ErrorBoundary key={node.id}>
              <MemoizedSection node={node} />
            </ErrorBoundary>
          ))}
        </div>
      </ErrorBoundary>
    </div>
  );
}
