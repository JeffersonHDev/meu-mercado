import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, StatusBar, } from 'react-native';
import Header from './src/components/Header';

export default function App() {
    return (
        <SafeAreaView style={styles.safeArea}>
            {/*Cofigura a barra de status do celular*/}
            <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
            <View style={styles.container}>
                <Header nomeUsuario="João" />
                <Text style={styles.title}>Meu Mercado</Text>
                <Text style={styles.subtitle}>Olá João! O App está online!</Text>
                <Text style={styles.instruction}></Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f8f9fa', //Fundo claro do layout
    },

    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2E7D32', // Verde do Tema
        marginBottom: 8,
    },

    subtitle: {
        fontSize: 18,
        fontWeght: '600',
        color: '#333333',
        marginBottom: 12,
    },

    instruction: {
        fontSize: 14,
        color: '#666666',
        textAlign: 'center',
    },
});
