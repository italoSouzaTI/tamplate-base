import { createGreetingRepository } from '../../features/home/data/greetingRepositoryImpl';
import { env } from '../config/env';
import { createAxiosClient } from '../http/axiosClient';

import type { AppContainer } from './container';

export function createContainer(): AppContainer {
  const http = createAxiosClient({ baseURL: env.apiBaseUrl });

  return {
    greetingRepository: createGreetingRepository(http),
  };
}
