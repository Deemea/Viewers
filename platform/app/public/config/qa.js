/** @type {AppTypes.Config} */
// QA environment configuration.
// Built with: APP_CONFIG=config/qa.js
const { baseConfig } = window.deemeaConfig;

window.config = {
  ...baseConfig,
  name: 'config/qa.js',
  // Webapp origins allowed to embed the viewer and exchange postMessage with it
  allowedParentOrigins: ['https://app.qa.deemea.com', 'https://www.app.qa.deemea.com'],
  dangerouslyUseDynamicConfig: {
    enabled: false,
  },
};
