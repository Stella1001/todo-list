import { StyleSheet, Text } from "react-native";

export default function TitleText({children}){
    return <Text style={styles.text}>{children}</Text>;
}

const styles = StyleSheet.create({

    text: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    }

});