import {StyleSheet, Text} from 'react-native';

export default function TagText({children}){

    return(
        <Text style={styles.text}>{children}</Text>
    )
}

const styles = StyleSheet.create({

    text: {

        fontSize: 14
    }
})