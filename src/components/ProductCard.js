import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';

export default function ProductCard({ produto, aoMudarPreco }) {
  const [precoNovo, setPrecoNovo] = useState('');

  const valorAnterior = parseFloat(produto?.precoAnterior || 0);
  const valorNovo = parseFloat(precoNovo.replace(',', '.')) || 0;

  let corFundo = '#FFFFFF';
  let corBorda = '#E0E0E0';
  let textoComparacao = null;

  if (precoNovo !== '' && valorNovo > 0) {
    if (valorNovo < valorAnterior) {
      corFundo = '#E8F5E9';
      corBorda = '#81C784';
      textoComparacao = 'Mais barato! 🎉';
    } else if (valorNovo > valorAnterior) {
      corFundo = '#FFEBEE';
      corBorda = '#E57373';
      textoComparacao = 'Mais caro! ⚠️';
    } else {
      corFundo = '#FFF8E1';
      corBorda = '#FFD54F';
      textoComparacao = 'Mesmo preço';
    }
  }

  const lidarComMudancaPreco = (texto) => {
    setPrecoNovo(texto);
    if (aoMudarPreco) {
      const valorNumerico = parseFloat(texto.replace(',', '.')) || 0;
      aoMudarPreco(produto.id, valorNumerico, valorAnterior);
    }
  };

  return (
    <View style={[styles.card, { backgroundColor: corFundo, borderColor: corBorda }]}>
      <Text style={styles.emoji}>{produto?.emoji || '🛒'}</Text>      
      <Text style={styles.nome} numberOfLines={1}>{produto?.nome || 'Produto'}</Text>
      <Text style={styles.peso}>{produto?.peso || '1 un'}</Text>

      <View style={styles.historicoContainer}>
        <Text style={styles.historicoLabel}>Anterior:</Text>
        <Text style={styles.historicoValor}>R$ {valorAnterior.toFixed(2)}</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.cifrao}>R$</Text>
        <TextInput
          style={styles.input}
          placeholder="0,00"
          placeholderTextColor="#A0A0A0"
          keyboardType="numeric"
          value={precoNovo}
          onChangeText={lidarComMudancaPreco}
        />
      </View>

      {textoComparacao && (
        <Text style={[
          styles.badge, 
          { color: valorNovo < valorAnterior ? '#2E7D32' : valorNovo > valorAnterior ? '#C62828' : '#F57F17' }
        ]}>
          {textoComparacao}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 12,
    width: '48%',
    borderWidth: 1.5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    marginBottom: 15,
  },
  emoji: { fontSize: 36, textAlign: 'center', marginBottom: 4 },
  nome: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  peso: { fontSize: 12, color: '#777', marginBottom: 6 },
  historicoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    backgroundColor: 'rgba(0,0,0,0.03)',
    padding: 4,
    borderRadius: 6,
  },
  historicoLabel: { fontSize: 11, color: '#666' },
  historicoValor: { fontSize: 11, fontWeight: 'bold', color: '#444' },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CCC',
    paddingHorizontal: 8,
    height: 38,
  },
  cifrao: { fontSize: 13, fontWeight: 'bold', color: '#555', marginRight: 4 },
  input: { flex: 1, fontSize: 14, fontWeight: 'bold', color: '#222' },
  badge: { fontSize: 11, fontWeight: 'bold', textAlign: 'center', marginTop: 6 },
});