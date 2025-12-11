import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
export default function Square (){
     // พท.สี่เหลี่ยม = กว้าง * ยาว
     // output = input * input
     // 50 = 5 * 10 

     const [Width, setWidth] = useState(0)
     const [Lenght, setLenght] = useState(0)
     const [area, set] = useState(0)

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
            {/* <Button title="กลับหน้าแรก" /> */}

            <TextInput style={styles.TextInput}
            placeholder="กรอกความกว้าง" 
            value={Width.toString()}
            onChangeText={(w) => setWidth(Number(w))}
            />
            <TextInput style={styles.TextInput} placeholder="กรอกความยาว" />

            <Button title="คำนวณ" />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"lightsalmon",
        justifyContent: "center",
        alignItems:"center",
        gap: 20
    },
    mainTitle:{
        fontSize:20,
        fontWeight:"700"
    },
    TextInput:{
        borderWidth: 1,
        width: "80%",
        borderColor:"yellow"
    }
})