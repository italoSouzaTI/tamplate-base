import { View } from 'react-native';

export function Spacer(props: { size: number }) {
  return <View style={{ height: props.size, width: props.size }} />;
}
