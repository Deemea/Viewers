/** @type {AppTypes.Config} */
// Development environment configuration.
// Built with: APP_CONFIG=config/dev.js
const { baseConfig, getDynamicDataSources } = window.deemeaConfig;

window.config = {
  ...baseConfig,
  name: 'config/dev.js',
  defaultDataSourceName: 'DEV_SANTY',
  // Webapp origins allowed to embed the viewer and exchange postMessage with it
  // (localhost: local webapp pointed at the dev viewer)
  allowedParentOrigins: ['https://app.dev.deemea.com', 'http://localhost:3005'],
  dangerouslyUseDynamicConfig: {
    enabled: false,
  },
  dataSources: getDynamicDataSources({
    SANDBOX: 'https://sandbox.deemea.com/api/v1/didier',
    SANDBOX_V2: 'https://sandbox.dev.deemea.com/api/v1/didier',
    DEV_SANTY: 'https://santy-dev.deemea.com/api/v1/didier',
    DEV_F4C: 'https://dev.f4c.deemea.com/api/v1/didier',
  }),
};
