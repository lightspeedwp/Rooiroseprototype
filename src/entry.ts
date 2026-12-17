// Entry point: only loads the React app outside the Figma iframe.
// Inside the iframe index.html shows the static preview, and the app graph
// is never fetched or evaluated.
const iframeFlags = [
  (window as any).__REACT_DISABLED__,
  (window as any).__FIGMA_IFRAME_MODE__,
  (window as any).__BLOCK_VITE_SCRIPT__,
  (window as any).__NO_REACT__,
];

const isIframe = (() => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
})();

if (iframeFlags.some((flag) => flag === true) || isIframe) {
  console.log('[Entry] Figma iframe detected - React app not loaded');
} else {
  import('./main');
}
