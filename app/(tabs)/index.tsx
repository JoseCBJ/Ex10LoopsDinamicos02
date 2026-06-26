import { useState } from "react";
import { Text, View, StyleSheet, TextInput, TouchableOpacity, FlatList } from "react-native";

export default function CheckListPreventivo() {
  const [atividade, setAtividade]=useState<string[]>([]);
  const [verRegistro, setVerRegistro] = useState(false);
  const [textInput, setTextInput]=useState("");

  const addAtividade = () => {
    setAtividade([...atividade, textInput]);//fila
    //[textInput, ...atividade] pilha
    setTextInput("");
  }
  return (
    <View style={styles.default}>
      <Text>Digite a atividade a ser registrada</Text>
      <TextInput
        placeholder="digite a atividade aqui"
        onChangeText={setTextInput}
        value={textInput}
      />
      <TouchableOpacity onPress={()=>{addAtividade();setVerRegistro(!verRegistro)}}>
        <Text>{verRegistro ? "Fechar registro": "Abrir regsitro"}</Text>
      </TouchableOpacity>
      {verRegistro ? (
        <View>
          <FlatList
            data={atividade}
            keyExtractor={(item, index)=>index.toString()}
            renderItem={({item})=><Text>{item}</Text>}
          />
        </View>
      ): null}
    </View>
  );
}

const styles = StyleSheet.create({
  default: {
    flex: 1,
    backgroundColor: 'blue',
    borderTopWidth: 30,
    padding: 15,
  },
});