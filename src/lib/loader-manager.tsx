let requests = 0;
let setLoading: ((loading: boolean) => void) | null = null;

export const loaderManager = {
  subscribe(fn: (loading: boolean) => void) {
    setLoading = fn;
  },
  start() {
    requests++;
    setLoading?.(true);
  },
  stop() {
    requests = Math.max(0, requests - 1);
    if (requests === 0) setLoading?.(false);
  },
};
