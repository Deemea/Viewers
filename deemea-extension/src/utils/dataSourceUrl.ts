/**
 * The Deemea webapp sends, along with the auth token, the dicomweb URL of the center that holds
 * the study (e.g. https://straubing.deemea.com/api/v1/didier). The viewer points its data source
 * at that URL, so the centers do not have to be listed in platform/app/public/config/*.js.
 */

const LOCALHOST_HOSTNAMES = ['localhost', '127.0.0.1'];

/**
 * The auth token is sent to this URL: only https is accepted, plus http on localhost for local
 * development.
 */
export const isAllowedDataSourceUrl = (url: unknown): url is string => {
  if (typeof url !== 'string') {
    return false;
  }
  try {
    const { protocol, hostname } = new URL(url);
    return (
      protocol === 'https:' || (protocol === 'http:' && LOCALHOST_HOSTNAMES.includes(hostname))
    );
  } catch {
    return false;
  }
};

/** Points the active dicomweb data source at the given root URL (QIDO, WADO-RS and WADO-URI). */
export const setActiveDataSourceUrl = (
  extensionManager: AppTypes.ExtensionManager,
  url: string
): void => {
  const definition = extensionManager.getActiveDataSourceDefinition();
  if (!definition) {
    return;
  }

  extensionManager.updateDataSourceConfiguration(definition.sourceName, {
    ...definition.configuration,
    qidoRoot: url,
    wadoRoot: url,
    wadoUriRoot: url,
  });
};
