import { StyleSheet } from "react-native";
import TagText from './TagText';

export default function Task ({children}){
    return (
        <TagText>{children}</TagText>
    )
}
