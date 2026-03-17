import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';

import { RootNavigator } from './navigation/RootNavigator';
import { AppContainerProvider } from './providers/AppContainerProvider';
import { ReactQueryProvider } from './providers/ReactQueryProvider';

export function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ReactQueryProvider>
        <AppContainerProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </AppContainerProvider>
      </ReactQueryProvider>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
