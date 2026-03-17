import type { Greeting } from './greeting';

export type GreetingRepository = {
  getGreeting(): Promise<Greeting>;
};
