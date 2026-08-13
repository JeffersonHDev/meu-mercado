import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';

const categorias = [
  { id: '1', nome: 'Todas', icone: '🛒' },
  { id: '2', nome: 'Hortifrúti', icone: '🍎' },
  { id: '3', nome: 'Padaria', icone: '🍞' },
  { id: '4', nome: 'Bebidas', icone: '🧃' },
  { id: '5', nome: 'Carnes', icone: '🥩' },
  { id: '6', nome: 'Laticínios', icone: '🧀' },
];

export default function Categories() {
  const [selecionada, setSelecionada] = useState('1');

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categorias.map((item) => {
        const isSelected = item.id === selecionada;
        return (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, isSelected && styles.cardSelecionado]}
            onPress={() => setSelecionada(item.id)}
          >
            <Text style={styles.icone}>{item.icone}</Text>
            <Text style={[styles.texto, isSelected && styles.textoSelecionado]}>
              {item.nome}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 10,
    paddingBottom: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  cardSelecionado: {
    backgroundColor: '#2E7D32',
  },
  icone: {
    fontSize: 16,
  },
  texto: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  textoSelecionado: {
    color: '#FFFFFF',
  },
});