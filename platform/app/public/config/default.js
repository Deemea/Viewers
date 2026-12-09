/** @type {AppTypes.Config} */
// Local development configuration ONLY.
// Deployed environments use config/dev.js, config/qa.js or config/prod.js
// (selected via the APP_CONFIG build arg / env variable).
const { baseConfig, createCenterDataSource, createDidierDataSource } = window.deemeaConfig;

window.config = {
  ...baseConfig,
  name: 'config/default.js',
  // Webapp origins allowed to embed the viewer and exchange postMessage with it (local webapp)
  allowedParentOrigins: ['http://localhost:3005'],
  dangerouslyUseDynamicConfig: {
    enabled: true,
    // Only allow config URLs from trusted deemea.com subdomains or localhost (dev)
    regex:
      /(https:\/\/[a-zA-Z0-9-]+\.deemea\.com(\/[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]*)*)|(http:\/\/localhost(:[0-9]+)?(\/[a-zA-Z0-9\-._~:/?#[\]@!$&'()*+,;=%]*)*)/,
  },
  dataSources: [
    // Local Bernard, used when the viewer is opened on its own (no webapp to send the center URL)
    createCenterDataSource('http://localhost:5020/v1/didier'),
    createDidierDataSource('DICOMWEB', 'https://d14fa38qiwhyfd.cloudfront.net/dicomweb'),
  ],
  httpErrorHandler: error => {
    // This is 429 when rejected from the public idc sandbox too often.
    // console.warn(error.status);
    // Could use services manager here to bring up a dialog/modal if needed.
  },
};
