import React from "react";
import { router } from "expo-router";
import { TouchableOpacity, Text, Alert } from "react-native";
import estilos from "../styles/style";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function BotaoLogin({ email, senha }) {
    const [processando, setProcessando] = React.useState(false);
    
    const verificarLogin = async () => {
        try {
            setProcessando(true);
            const jsonValue = await AsyncStorage.getItem('usuario');

            if (jsonValue) {
                const usuario = JSON.parse(jsonValue);

                if (usuario.email === email && usuario.senha === senha) {
                    Alert.alert('Login bem-sucedido!');
                    router.push('/telaDashboard');
                } else {
                    Alert.alert('E-mail ou senha incorretos.');
                }
            } else {
                Alert.alert('Nenhum usuário cadastrado encontrado.');
            }
        } catch (e) {
            console.log('Erro ao verificar o login:', e);
            Alert.alert('Ocorreu um erro ao tentar fazer login.');
        } finally {
            setProcessando(false);
        }
    };

    return (
        <TouchableOpacity 
            style={estilos.botao} 
            onPress={verificarLogin}
            disabled={processando}
        >
            <Text style={estilos.textoBotao}>Entrar</Text>
        </TouchableOpacity>
    );
}