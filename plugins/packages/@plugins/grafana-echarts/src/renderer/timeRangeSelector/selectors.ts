// Keep only the Grafana picker selectors used by the standalone renderer. Importing
// `@grafana/e2e-selectors` bundles its complete dashboard and component selector registry.
export const selectors = {
  components: {
    TimePicker: {
      openButton: 'data-testid TimePicker Open Button',
      overlayContent: 'data-testid TimePicker Overlay Content',
    },
  },
};
