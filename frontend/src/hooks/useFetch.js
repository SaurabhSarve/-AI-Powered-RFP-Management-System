import { useEffect, useRef, useState, useCallback } from 'react';
import api from '../services/api';

/**
 * useFetch - simple data fetching hook using axios instance (frontend/src/services/api.js)
 *
 * @param {string} url - API path (e.g. '/rfps' — will be appended to API base)
 * @param {object} options - axios request config (method, params, data, headers, etc.)
 * @param {object} opts - additional options: { auto: true/false, deps: [] }
 *
 * Returns: { data, error, loading, refetch }
 */
export default function useFetch(url, options = {}, opts = {}) {
  const { auto = true, deps = [] } = opts;
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(Boolean(auto));
  const fetchIdRef = useRef(0);

  const fetcher = useCallback(async (overrideOptions = {}) => {
    const fetchId = ++fetchIdRef.current;
    setLoading(true);
    setError(null);
    try {
      // Merge options, allow override
      const cfg = { ...(options || {}), ...(overrideOptions || {}) };

      // Use AbortController so callers can cancel; axios supports 'signal'
      const controller = new AbortController();
      cfg.signal = controller.signal;

      // call axios (api is configured baseURL)
      const resp = await api.request({ url, ...cfg });

      // only update state if this fetch is the latest
      if (fetchId === fetchIdRef.current) {
        setData(resp.data);
        setLoading(false);
      }
      return resp.data;
    } catch (err) {
      // ignore abort errors
      if (err?.name === 'CanceledError' || err?.message === 'canceled') {
        return;
      }
      setError(err);
      setLoading(false);
      throw err;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, JSON.stringify(options)]); // options serialized to include in deps

  // auto-run when url/options change
  useEffect(() => {
    if (!auto) return;
    let mounted = true;
    (async () => {
      try {
        await fetcher();
      } catch (e) {
        if (mounted) {
          // error state already set in fetcher
        }
      }
    })();
    return () => { mounted = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher, ...deps]);

  const refetch = useCallback((overrideOptions) => {
    return fetcher(overrideOptions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher]);

  return { data, error, loading, refetch };
}
