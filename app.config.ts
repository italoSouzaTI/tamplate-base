import 'dotenv/config';

import type { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => {
  const extra: Record<string, unknown> = (config.extra ?? {}) as unknown as Record<string, unknown>;

  const apiBaseUrl =
    process.env.API_BASE_URL ??
    (typeof extra.apiBaseUrl === 'string' ? extra.apiBaseUrl : undefined);

  return {
    ...config,
    extra: {
      ...extra,
      apiBaseUrl,
    },
  };
};
