import type { AxiosInstance } from 'axios';

import type { ApiError } from '../../../infra/http/apiError';
import type { Greeting } from '../domain/greeting';
import type { GreetingRepository } from '../domain/greetingRepository';

type GreetingDto = { message: string };

export function createGreetingRepository(http: AxiosInstance): GreetingRepository {
  return {
    async getGreeting(): Promise<Greeting> {
      try {
        const res = await http.get<GreetingDto>('/greeting');
        return { message: res.data.message };
      } catch (e: unknown) {
        const err = e as ApiError;
        throw new Error(err.message);
      }
    },
  };
}
