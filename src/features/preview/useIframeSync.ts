import { useEffect, useState, useCallback, useRef } from 'react';
import type { NodeSchema } from '@/store/builder';

export type IframeMessageType = 'SYNC_SCHEMA' | 'PATCH_SCHEMA' | 'IFRAME_READY' | 'IFRAME_ERROR';

export interface IframeMessage {
  type: IframeMessageType;
  payload?: any;
}

export interface IframeSyncStats {
  lastSyncTime: number;
  payloadSizeBytes: number;
  syncType: 'FULL' | 'PATCH';
  version: number;
}

export interface IframeSyncOptions {
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
  schema: NodeSchema[];
  onReady?: () => void;
  onError?: (error: string) => void;
  targetOrigin?: string; // For security validation
}

/**
 * Custom debouncer to prevent excessive postMessages during rapid typing or dragging.
 */
function debounce<T extends (...args: any[]) => void>(func: T, wait: number): T {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return ((...args: any[]) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  }) as T;
}

export function useIframeSync({ iframeRef, schema, onReady, onError, targetOrigin = window.location.origin }: IframeSyncOptions) {
  const [isReady, setIsReady] = useState(false);
  const [isDisconnected, setIsDisconnected] = useState(false);
  const [syncStats, setSyncStats] = useState<IframeSyncStats | null>(null);
  
  // Keep track of what we sent to perform diffing
  const lastSentSchemaRef = useRef<NodeSchema[]>([]);
  const versionRef = useRef<number>(0);

  // Strongly typed schema validation
  const validateSchema = (data: any): boolean => {
    if (!Array.isArray(data)) return false;
    return data.every(node => typeof node === 'object' && node !== null && typeof node.id === 'string' && typeof node.type === 'string');
  };

  // Securely blast the schema to the iframe using postMessage
  const syncSchema = useCallback(
    debounce((newSchema: NodeSchema[]) => {
      if (!iframeRef.current?.contentWindow || !isReady) return;
      if (!validateSchema(newSchema)) {
        console.warn('Schema validation failed during sync');
        return;
      }
      
      try {
        const prevSchema = lastSentSchemaRef.current;
        let isPatch = false;
        let payload: any = newSchema;
        let messageType: IframeMessageType = 'SYNC_SCHEMA';

        // Basic Incremental Patch Optimization:
        // If the array lengths match, we look for targeted updates to avoid deep-cloning all unaltered sections.
        if (prevSchema.length > 0 && prevSchema.length === newSchema.length) {
          // Identify modified nodes by reference equality
          const patches = newSchema.filter((node, i) => node !== prevSchema[i]);
          
          if (patches.length < newSchema.length && patches.length > 0) {
            isPatch = true;
            messageType = 'PATCH_SCHEMA';
            payload = patches; // Send only the nodes that changed
          } else if (patches.length === 0) {
            // Nothing changed, skip sending
            return;
          }
        }

        const message: IframeMessage = {
          type: messageType,
          payload: payload,
        };

        const serialized = JSON.stringify(message); // Force stringify to calculate exact byte size and ensure pure cloning
        const byteSize = new Blob([serialized]).size;

        iframeRef.current.contentWindow.postMessage(message, targetOrigin);
        
        // Update stats and references
        versionRef.current += 1;
        lastSentSchemaRef.current = newSchema;
        setIsDisconnected(false);

        setSyncStats({
          lastSyncTime: Date.now(),
          payloadSizeBytes: byteSize,
          syncType: isPatch ? 'PATCH' : 'FULL',
          version: versionRef.current
        });
      } catch (err) {
        setIsDisconnected(true);
      }
    }, 60), // 60ms debounce roughly matches 16fps throttle, smoothing out rapid drag events
    [iframeRef, isReady, targetOrigin]
  );

  // Effect to trigger sync whenever schema changes
  useEffect(() => {
    if (isReady) {
      syncSchema(schema);
    }
  }, [schema, isReady, syncSchema]);

  // Lifecycle memory leak prevention and origin security listener
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Security Validation: Origin checking
      if (event.origin !== targetOrigin) {
        console.warn('Blocked message from untrusted origin:', event.origin);
        return;
      }

      // Safe event parsing
      const data = event.data as IframeMessage;
      
      if (!data || typeof data.type !== 'string') return;

      switch (data.type) {
        case 'IFRAME_READY':
          setIsReady(true);
          setIsDisconnected(false);
          onReady?.();
          // Force a full initial blast when ready
          const message: IframeMessage = { type: 'SYNC_SCHEMA', payload: schema };
          iframeRef.current?.contentWindow?.postMessage(message, targetOrigin);
          lastSentSchemaRef.current = schema;
          versionRef.current = 1;
          break;
        case 'IFRAME_ERROR':
          setIsDisconnected(true);
          onError?.(data.payload || 'Unknown iframe error');
          break;
        default:
          // Ignore unrelated messages
          break;
      }
    };

    window.addEventListener('message', handleMessage);

    // Lifecycle cleanup
    return () => {
      window.removeEventListener('message', handleMessage);
      setIsReady(false);
    };
  }, [targetOrigin, schema, onReady, onError, iframeRef]);

  return { isReady, isDisconnected, syncSchema, syncStats };
}
