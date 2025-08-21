import { StyleSheet, TextInput } from "react-native";

export default function TextField ({placeholder, value, onChangeText}){

    return (
        <TextInput 
        style = {styles.input}
        placeholder= {placeholder}
        value={value}
        onChangeText = {onChangeText}
        />
    );
}

const styles = StyleSheet.create({

    input: {

        height: 40,
        width: 150,
        borderColor: "gray",
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 8,
        marginHorizontal: 5,
    },

});
