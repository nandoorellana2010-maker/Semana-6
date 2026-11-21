import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import NavegacionDrawerComponent from './Componentes/NavegacionDrawerComponent';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="auto" />
      <NavegacionDrawerComponent />
    </GestureHandlerRootView>
  );
}
