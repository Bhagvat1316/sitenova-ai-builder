import { useEffect, useRef, useState, useCallback } from 'react';
import { useUpdateProjectMutation } from './useProjects';
import type { NodeSchema } from '@/store/builder';
import { useToastStore } from '@/store/toast';

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

interface AutosaveOptions {
  projectId: string;
  schema: NodeSchema[];
  debounceMs?: number;
}

export function useAutosave({ projectId, schema, debounceMs = 2000 }: AutosaveOptions) {
  const [status, setStatus] = useState<SaveStatus>('idle');
  const updateMutation = useUpdateProjectMutation();
  const addToast = useToastStore((s) => s.addToast);
  
  // Keep track of the latest schema via ref to avoid stale closures in timeouts
  const latestSchemaRef = useRef(schema);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const retryCountRef = useRef(0);
  const isFirstMount = useRef(true);
  
  // Track sequence to prevent stale requests (though we only push, it's good practice)
  const saveSequenceRef = useRef(0);

  // Hash function to prevent saving exact same schema (deduplication)
  const hashSchema = (s: NodeSchema[]) => JSON.stringify(s);
  const lastSavedHashRef = useRef<string>('');

  useEffect(() => {
    latestSchemaRef.current = schema;
    
    // Mirror to localStorage instantly for offline recovery
    if (projectId && schema.length > 0) {
      try {
        localStorage.setItem(`sitenova_draft_${projectId}`, JSON.stringify({
          timestamp: Date.now(),
          schema
        }));
      } catch (e) {
        console.warn('Failed to mirror draft to localStorage', e);
      }
    }
  }, [schema, projectId]);

  const triggerSave = useCallback(async (isRetry = false) => {
    if (!projectId) return;

    const currentHash = hashSchema(latestSchemaRef.current);
    if (!isRetry && currentHash === lastSavedHashRef.current) {
       setStatus('saved');
       return;
    }

    setStatus('saving');
    const currentSequence = ++saveSequenceRef.current;

    try {
      await updateMutation.mutateAsync({
        id: projectId,
        data: { schema: latestSchemaRef.current, updatedAt: new Date().toISOString() }
      });

      // If a newer save started while this one was in flight, ignore the success state of this old one
      if (currentSequence === saveSequenceRef.current) {
        setStatus('saved');
        lastSavedHashRef.current = currentHash;
        retryCountRef.current = 0; // Reset retries on success
      }
    } catch (err) {
      if (currentSequence === saveSequenceRef.current) {
        setStatus('error');
        // Exponential backoff retry logic
        if (retryCountRef.current < 4) {
          retryCountRef.current++;
          const backoffDelay = Math.pow(2, retryCountRef.current) * 1000;
          console.warn(`[Autosave] Save failed. Retrying in ${backoffDelay}ms... (Attempt ${retryCountRef.current})`);
          setTimeout(() => triggerSave(true), backoffDelay);
        } else {
          addToast('Persistent network failure. Your draft is saved locally.', 'error');
        }
      }
    }
  }, [projectId, updateMutation, addToast]);

  useEffect(() => {
    // Skip autosave on initial mount hydration
    if (isFirstMount.current) {
      isFirstMount.current = false;
      lastSavedHashRef.current = hashSchema(schema);
      return;
    }

    if (!projectId) return;

    // Clear existing debounce timer
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    // Indicate unsaved changes immediately in the UI if it changed
    if (hashSchema(schema) !== lastSavedHashRef.current) {
      setStatus('idle'); // We can treat 'idle' as 'unsaved changes' before debounce fires
    }

    // Set new debounce timer
    saveTimeoutRef.current = setTimeout(() => {
      triggerSave();
    }, debounceMs);

    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, [schema, projectId, debounceMs, triggerSave]);

  return {
    status,
    isError: status === 'error',
    isSaving: status === 'saving',
    isSaved: status === 'saved',
    isUnsaved: status === 'idle' && hashSchema(schema) !== lastSavedHashRef.current,
    forceSave: () => triggerSave()
  };
}
