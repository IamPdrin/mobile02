import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, View, TextInput, TouchableWithoutFeedback, Keyboard } from 'react-native';
import BotaoLogin from '../components/botaoLogin';
import BotaoCadastro from '../components/botaoCadastro';
import estilos from '../styles/style';


export default function App() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={estilos.container}>
        <Text style={estilos.titulo}>Bem vindo!</Text>

        <TextInput 
          style={estilos.input} 
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput 
          style={estilos.input} 
          placeholder="Senha" 
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <BotaoLogin email={email} senha={senha}/>
        <BotaoCadastro/>

        <StatusBar style="auto" />
      </View>
    </TouchableWithoutFeedback>
  );
}
