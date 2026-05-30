import React from 'react';

interface UploadInput {
  file?: File;
  url?: string;
  base64?: string;
  buffer?: Buffer;
}

interface UploadResult {
  url?: string;
  mimeType?: string | null;
  error?: string;
}

interface UploadHookResult {
  loading: boolean;
}

function useUpload(): [(input: UploadInput) => Promise<UploadResult>, UploadHookResult] {
  const [loading, setLoading] = React.useState(false);

  const upload = React.useCallback(async (input: UploadInput): Promise<UploadResult> => {
    try {
      setLoading(true);
      let response: Response;

      if ('file' in input && input.file) {
        const formData = new FormData();
        formData.append('file', input.file);
        response = await fetch('/api/upload', { method: 'POST', body: formData });
      } else if ('url' in input && input.url) {
        response = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: input.url }),
        });
      } else if ('base64' in input && input.base64) {
        response = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ base64: input.base64 }),
        });
      } else {
        response = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: input.buffer as unknown as BodyInit,
        });
      }

      if (!response.ok) {
        if (response.status === 413) throw new Error('Upload failed: File too large.');
        throw new Error(`Upload failed (${response.status})`);
      }

      const data = await response.json();
      return { url: data.url, mimeType: data.mimeType || null };
    } catch (err) {
      if (err instanceof Error) return { error: err.message };
      return { error: 'Upload failed' };
    } finally {
      setLoading(false);
    }
  }, []);

  return [upload, { loading }];
}

export { useUpload };
export default useUpload;
