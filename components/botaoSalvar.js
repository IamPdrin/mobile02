import React from "react";
import { router } from "expo-router";
import { TouchableOpacity, Text } from "react-native";
import estilos from "../styles/style";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function BotaoSalvar({ nome, email, senha}) {
    const salvarDados = async () => {
        try {
            const dados = { nome, email, senha };
            const jsonValue = JSON.stringify(dados);
            await AsyncStorage.setItem('usuario', jsonValue)
            console.log('Dados salvos com sucesso!');

            router.push('/');
        } catch (e) {
            console.log('Erro ao salvar os dados:', e);
            return false;
        }
        return true;
    };

    return (
        <TouchableOpacity style={estilos.botao} onPress={salvarDados}>
            <Text style={estilos.textoBotao}>Cadastrar</Text>
        </TouchableOpacity>
    );
}