import Constants from 'expo-constants';
import { z } from 'zod';

const EnvSchema = z.object({
  apiBaseUrl: z.string().url(),
});

type Env = z.infer<typeof EnvSchema>;

function readExtra(): unknown {
  // `expoConfig` em runtime (Expo Go / builds). Fallback para `manifest` por compat.
  const manifestExtra = (Constants.manifest as { extra?: unknown } | null | undefined)?.extra;
  return Constants.expoConfig?.extra ?? manifestExtra;
}

export const env: Env = EnvSchema.parse(readExtra());
