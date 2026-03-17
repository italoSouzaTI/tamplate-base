import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react-native';

import { AppContainerProvider } from '../../../app/providers/AppContainerProvider';

import { HomeScreen } from './HomeScreen';

describe('HomeScreen', () => {
  it('renders title', async () => {
    const client = new QueryClient();
    render(
      <QueryClientProvider client={client}>
        <AppContainerProvider
          container={{
            greetingRepository: {
              getGreeting() {
                return Promise.resolve({ message: 'Olá' });
              },
            },
          }}
        >
          <HomeScreen />
        </AppContainerProvider>
      </QueryClientProvider>,
    );

    expect(screen.getByText('Home')).toBeTruthy();
    await waitFor(() => expect(screen.getByTestId('greeting')).toBeTruthy());
  });
});
