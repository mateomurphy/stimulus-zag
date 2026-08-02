// happy-dom doesn't implement visualViewport, which the tour machine reads on
// resize. Provide a minimal stub so those code paths run under test.
if (typeof window !== "undefined" && !window.visualViewport) {
  Object.defineProperty(window, "visualViewport", {
    configurable: true,
    value: {
      width: 1024,
      height: 768,
      offsetLeft: 0,
      offsetTop: 0,
      pageLeft: 0,
      pageTop: 0,
      scale: 1,
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() {
        return false
      },
    },
  })
}
