
import { StyleSheet, View} from 'react-native';
import TagText from './TagText';
import SubmitButton from './SubmitButton';
import TextField from './TextField';

export default function TaskMenu (){
    return (

        <View style={styles.container}>
            <TagText>Tarea: </TagText>
            <TextField placeholder={'Nombre de tarea'}></TextField>
            <SubmitButton title="Añadir" onPress= {() => alert("La tarea ha sido agregada con éxito")}
            ></SubmitButton>
        </View>
    )

}

const styles = StyleSheet.create({
  container: {
    
    flexDirection: "row",
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});