import { ActivityIndicator, Button, Text, View } from 'react-native';

import { Spacer } from '../../../shared/ui/atoms/Spacer';
import { useHomeViewModel } from '../view-model/useHomeViewModel';

export function HomeScreen() {
  const { state, actions } = useHomeViewModel();

  return (
    <View>
      <Text>Home</Text>
      <Spacer size={12} />
      {state.status === 'loading' && <ActivityIndicator />}
      {state.status === 'ready' && <Text testID="greeting">{state.message}</Text>}
      {state.status === 'error' && <Text testID="error">{state.message}</Text>}
      <Spacer size={12} />
      <Button title="Recarregar" onPress={actions.reload} />
    </View>
  );
}
