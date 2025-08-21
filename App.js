import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View} from 'react-native';
import TaskMenu from './components/TaskMenu';
import TitleText from './components/TitleText';
export default function App() {
  return (
    <View style={styles.container}>
      <TitleText>Listado de Tareas</TitleText>
      <TaskMenu/>
      <StatusBar style="auto" />
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    backgroundColor: '#fff',
    alignItems: 'center',
    
  },
  
});
