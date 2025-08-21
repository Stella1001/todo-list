import {Button } from "react-native";

export default function SubmitButton ({title, onPress}){

    return(
        <Button title={title} onPress={onPress} color='blue'/>

    );
}
