import type { GreetingRepository } from '../../features/home/domain/greetingRepository';

export type AppContainer = {
  greetingRepository: GreetingRepository;
};
