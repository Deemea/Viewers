/** @type {AppTypes.Config} */
// Production environment configuration.
// Built with: APP_CONFIG=config/prod.js
const { baseConfig } = window.deemeaConfig;

window.config = {
  ...baseConfig,
  name: 'config/prod.js',
  // Webapp origins allowed to embed the viewer and exchange postMessage with it
  allowedParentOrigins: ['https://app.deemea.com', 'https://www.app.deemea.com'],
  // No dynamic config in production (reduces attack surface)
  dangerouslyUseDynamicConfig: {
    enabled: false,
  },
};
