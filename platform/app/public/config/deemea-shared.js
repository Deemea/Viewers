/**
 * Shared helpers for Deemea OHIF configs (default.js, dev.js, qa.js, prod.js).
 * Loaded as a plain script — exposes helpers on window.deemeaConfig.
 */
(function () {
  /**
   * Builds a dicomweb data source entry for a Didier (or Diego) endpoint.
   * @param {string} sourceName - The OHIF sourceName (used in the URL: /deemea/<sourceName>)
   * @param {string} [rootUrl] - The dicomweb root URL (e.g. https://xxx.deemea.com/api/v1/didier)
   */
  function createDidierDataSource(sourceName, rootUrl) {
    return {
      namespace: '@ohif/extension-default.dataSourcesModule.dicomweb',
      sourceName: sourceName,
      configuration: {
        friendlyName: sourceName.toLowerCase() + '-didier',
        name: sourceName.toLowerCase() + '-didier',
        wadoUriRoot: rootUrl,
        qidoRoot: rootUrl,
        wadoRoot: rootUrl,
        qidoSupportsIncludeField: false,
        imageRendering: 'wadors',
        thumbnailRendering: 'wadors',
        enableStudyLazyLoad: true,
        supportsFuzzyMatching: true,
        supportsWildcard: false,
        staticWado: true,
        singlepart: 'bulkdata,video',
        bulkDataURI: {
          enabled: true,
          relativeResolution: 'studies',
          transform: url => url.replace('/pixeldata.mp4', '/rendered'),
        },
        omitQuotationForMultipartRequest: true,
      },
    };
  }

  /**
   * Single data source used for every center (route: /<mode>/center).
   * Its URL is not known here: the webapp sends the center's dicomweb URL along with the auth
   * token, and the viewer points this data source at it (see platform/app/src/routes/Mode/Mode.tsx).
   */
  const CENTER_DATA_SOURCE_NAME = 'center';

  /**
   * @param {string} [fallbackUrl] - URL used when no webapp sends one (viewer opened on its own, local only)
   */
  function createCenterDataSource(fallbackUrl) {
    return createDidierDataSource(CENTER_DATA_SOURCE_NAME, fallbackUrl);
  }

  /** Base config shared by all environments. */
  const baseConfig = {
    defaultDataSourceName: CENTER_DATA_SOURCE_NAME,
    dataSources: [createCenterDataSource()],
    routerBasename: null,
    extensions: [],
    modes: [],
    customizationService: {},
    showStudyList: false,
    maxNumberOfWebWorkers: 3,
    showWarningMessageForCrossOrigin: true,
    showCPUFallbackMessage: true,
    showLoadingIndicator: true,
    experimentalStudyBrowserSort: false,
    strictZSpacingForVolumeViewport: true,
    useSharedArrayBuffer: 'FALSE',
    groupEnabledModesFirst: true,
    allowMultiSelectExport: false,
    dicomUploadEnabled: true,
    investigationalUseDialog: { option: 'never' },
    disableConfirmationPrompts: true,
    maxNumRequests: {
      interaction: 300,
      thumbnail: 2,
      prefetch: 30,
    },
    studyPrefetcher: {
      enabled: true,
      displaySetsCount: 4,
      maxNumPrefetchRequests: 20,
      order: 'closest',
    },
  };

  window.deemeaConfig = {
    baseConfig: baseConfig,
    createDidierDataSource: createDidierDataSource,
    createCenterDataSource: createCenterDataSource,
  };
})();
