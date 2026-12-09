/** @type {AppTypes.Config} */
// Development environment configuration.
// Built with: APP_CONFIG=config/dev.js
const { baseConfig } = window.deemeaConfig;

window.config = {
  ...baseConfig,
  name: 'config/dev.js',
  // Webapp origins allowed to embed the viewer and exchange postMessage with it
  // (localhost: local webapp pointed at the dev viewer)
  allowedParentOrigins: ['https://app.dev.deemea.com', 'http://localhost:3005'],
  dangerouslyUseDynamicConfig: {
    enabled: false,
  },
};
