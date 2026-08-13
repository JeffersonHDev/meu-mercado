import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Modal, 
  TextInput,
  ScrollView 
} from 'react-native';
import ProductCard from './ProductCard';

const dadosIniciais = [
  {
    titulo: '🛒 Alimentos básicos',
    data: [
      { id: 'ab1', nome: 'Arroz', peso: '1 kg', precoAnterior: '0.00', emoji: '🍚' },
      { id: 'ab2', nome: 'Feijão', peso: '1 kg', precoAnterior: '0.00', emoji: '🫘' },
      { id: 'ab3', nome: 'Macarrão', peso: '500g', precoAnterior: '0.00', emoji: '🍝' },
      { id: 'ab4', nome: 'Farinha de mandioca', peso: '1 kg', precoAnterior: '0.00', emoji: '🥣' },
      { id: 'ab5', nome: 'Farinha de trigo', peso: '1 kg', precoAnterior: '0.00', emoji: '🌾' },
      { id: 'ab6', nome: 'Flocão de milho/cuscuz', peso: '500g', precoAnterior: '0.00', emoji: '🌽' },
      { id: 'ab7', nome: 'Aveia', peso: '200g', precoAnterior: '0.00', emoji: '🥣' },
      { id: 'ab8', nome: 'Fubá', peso: '500g', precoAnterior: '0.00', emoji: '🌽' },
    ],
  },
  {
    titulo: '🥫 Enlatados e temperos',
    data: [
      { id: 'et1', nome: 'Óleo de cozinha', peso: '900ml', precoAnterior: '0.00', emoji: '🛢️' },
      { id: 'et2', nome: 'Azeite', peso: '500ml', precoAnterior: '0.00', emoji: '🫒' },
      { id: 'et3', nome: 'Açúcar', peso: '1 kg', precoAnterior: '0.00', emoji: '🧊' },
      { id: 'et4', nome: 'Sal', peso: '1 kg', precoAnterior: '0.00', emoji: '🧂' },
      { id: 'et5', nome: 'Café', peso: '250g', precoAnterior: '0.00', emoji: '☕' },
      { id: 'et6', nome: 'Extrato/Molho tomate', peso: '340g', precoAnterior: '0.00', emoji: '🍅' },
      { id: 'et7', nome: 'Milho verde', peso: '1 lata', precoAnterior: '0.00', emoji: '🌽' },
      { id: 'et8', nome: 'Ervilha', peso: '1 lata', precoAnterior: '0.00', emoji: '🫛' },
      { id: 'et9', nome: 'Sardinha ou atum', peso: '1 lata', precoAnterior: '0.00', emoji: '🐟' },
      { id: 'et10', nome: 'Tempero pronto', peso: '1 un', precoAnterior: '0.00', emoji: '🌿' },
      { id: 'et11', nome: 'Alho', peso: '1 un', precoAnterior: '0.00', emoji: '🧄' },
      { id: 'et12', nome: 'Vinagre', peso: '500ml', precoAnterior: '0.00', emoji: '🍾' },
    ],
  },
  {
    titulo: '🥛 Café da manhã',
    data: [
      { id: 'cm1', nome: 'Leite', peso: '1 Litro', precoAnterior: '0.00', emoji: '🥛' },
      { id: 'cm2', nome: 'Achocolatado', peso: '400g', precoAnterior: '0.00', emoji: '🍫' },
      { id: 'cm3', nome: 'Biscoito doce', peso: '1 un', precoAnterior: '0.00', emoji: '🍪' },
      { id: 'cm4', nome: 'Biscoito salgado', peso: '1 un', precoAnterior: '0.00', emoji: '🍘' },
      { id: 'cm5', nome: 'Pão', peso: '1 un', precoAnterior: '0.00', emoji: '🍞' },
      { id: 'cm6', nome: 'Margarina', peso: '500g', precoAnterior: '0.00', emoji: '🧈' },
      { id: 'cm7', nome: 'Queijo', peso: '200g', precoAnterior: '0.00', emoji: '🧀' },
      { id: 'cm8', nome: 'Presunto', peso: '200g', precoAnterior: '0.00', emoji: '🥓' },
    ],
  },
  {
    titulo: '🍗 Carnes e proteínas',
    data: [
      { id: 'cp1', nome: 'Frango', peso: '1 kg', precoAnterior: '0.00', emoji: '🍗' },
      { id: 'cp2', nome: 'Carne bovina', peso: '1 kg', precoAnterior: '0.00', emoji: '🥩' },
      { id: 'cp3', nome: 'Carne moída', peso: '1 kg', precoAnterior: '0.00', emoji: '🥩' },
      { id: 'cp4', nome: 'Linguiça', peso: '1 kg', precoAnterior: '0.00', emoji: '🌭' },
      { id: 'cp5', nome: 'Ovos', peso: '1 dúzia', precoAnterior: '0.00', emoji: '🥚' },
    ],
  },
  {
    titulo: '🥬 Hortifruti',
    data: [
      { id: 'hf1', nome: 'Batata', peso: '1 kg', precoAnterior: '0.00', emoji: '🥔' },
      { id: 'hf2', nome: 'Cebola', peso: '1 kg', precoAnterior: '0.00', emoji: '🧅' },
      { id: 'hf3', nome: 'Tomate', peso: '1 kg', precoAnterior: '0.00', emoji: '🍅' },
      { id: 'hf4', nome: 'Cenoura', peso: '1 kg', precoAnterior: '0.00', emoji: '🥕' },
      { id: 'hf5', nome: 'Alface', peso: '1 un', precoAnterior: '0.00', emoji: '🥬' },
      { id: 'hf6', nome: 'Banana', peso: '1 kg', precoAnterior: '0.00', emoji: '🍌' },
      { id: 'hf7', nome: 'Laranja', peso: '1 kg', precoAnterior: '0.00', emoji: '🍊' },
      { id: 'hf8', nome: 'Mamão', peso: '1 un', precoAnterior: '0.00', emoji: '🥭' },
      { id: 'hf9', nome: 'Maçã', peso: '1 kg', precoAnterior: '0.00', emoji: '🍎' },
    ],
  },
  {
    titulo: '🧼 Produtos de limpeza',
    data: [
      { id: 'pl1', nome: 'Sabão em pó', peso: '1 kg', precoAnterior: '0.00', emoji: '🫧' },
      { id: 'pl2', nome: 'Sabão em barra', peso: '1 un', precoAnterior: '0.00', emoji: '🧼' },
      { id: 'pl3', nome: 'Detergente', peso: '500ml', precoAnterior: '0.00', emoji: '🧴' },
      { id: 'pl4', nome: 'Água sanitária', peso: '1 Litro', precoAnterior: '0.00', emoji: '🪣' },
      { id: 'pl5', nome: 'Desinfetante', peso: '1 Litro', precoAnterior: '0.00', emoji: '✨' },
      { id: 'pl6', nome: 'Esponja', peso: '1 un', precoAnterior: '0.00', emoji: '🧽' },
      { id: 'pl7', nome: 'Saco de lixo', peso: '1 un', precoAnterior: '0.00', emoji: '🗑️' },
      { id: 'pl8', nome: 'Papel-toalha', peso: '1 un', precoAnterior: '0.00', emoji: '🧻' },
    ],
  },
  {
    titulo: '🧴 Higiene pessoal',
    data: [
      { id: 'hp1', nome: 'Papel higiênico', peso: '1 un', precoAnterior: '0.00', emoji: '🧻' },
      { id: 'hp2', nome: 'Sabonete', peso: '1 un', precoAnterior: '0.00', emoji: '🧼' },
      { id: 'hp3', nome: 'Shampoo', peso: '1 un', precoAnterior: '0.00', emoji: '🧴' },
      { id: 'hp4', nome: 'Creme dental', peso: '1 un', precoAnterior: '0.00', emoji: '🪥' },
      { id: 'hp5', nome: 'Escova de dentes', peso: '1 un', precoAnterior: '0.00', emoji: '🪥' },
      { id: 'hp6', nome: 'Desodorante', peso: '1 un', precoAnterior: '0.00', emoji: '💨' },
      { id: 'hp7', nome: 'Absorvente', peso: '1 un', precoAnterior: '0.00', emoji: '🩸' },
    ],
  },
  {
    titulo: '🥤 Bebidas e outros',
    data: [
      { id: 'bo1', nome: 'Água mineral', peso: '1.5L', precoAnterior: '0.00', emoji: '💧' },
      { id: 'bo2', nome: 'Suco', peso: '1 Litro', precoAnterior: '0.00', emoji: '🧃' },
      { id: 'bo3', nome: 'Refrigerante', peso: '2 Litros', precoAnterior: '0.00', emoji: '🥤' },
      { id: 'bo4', nome: 'Leite de coco', peso: '200ml', precoAnterior: '0.00', emoji: '🥥' },
      { id: 'bo5', nome: 'Coco ralado', peso: '100g', precoAnterior: '0.00', emoji: '🥥' },
    ],
  },
];

export default function ProductList() {
  const [secoes, setSecoes] = useState(dadosIniciais);
  const [precosDigitados, setPrecosDigitados] = useState({});
  
  const [modalVisivel, setModalVisivel] = useState(false);
  const [secaoSelecionada, setSecaoSelecionada] = useState('');
  const [nome, setNome] = useState('');
  const [peso, setPeso] = useState('');
  const [preco, setPreco] = useState('');
  const [emoji, setEmoji] = useState('🛒');

  // Atualiza a soma quando um valor é inserido nos cards
  const atualizarPrecoItem = (id, valorNovo, valorAnterior) => {
    setPrecosDigitados(prev => ({
      ...prev,
      [id]: { novo: valorNovo, anterior: valorAnterior }
    }));
  };

  // Cálculos da Calculadora
  const totalAtual = Object.values(precosDigitados).reduce((acc, item) => acc + item.novo, 0);
  const totalAnteriorRef = Object.values(precosDigitados).reduce((acc, item) => item.novo > 0 ? acc + item.anterior : acc, 0);
  const diferenca = totalAtual - totalAnteriorRef;

  const abrirModalCadastro = (tituloSecao) => {
    setSecaoSelecionada(tituloSecao);
    setModalVisivel(true);
  };

  const adicionarProduto = () => {
    if (!nome || !preco) return;

    const novoItem = {
      id: Date.now().toString(),
      nome,
      peso: peso || '1 un',
      precoAnterior: preco.replace(',', '.'),
      emoji: emoji || '🛒',
    };

    setSecoes(prevSecoes =>
      prevSecoes.map(secao => {
        if (secao.titulo === secaoSelecionada) {
          return { ...secao, data: [...secao.data, novoItem] };
        }
        return secao;
      })
    );

    setNome(''); setPeso(''); setPreco(''); setEmoji('🛒');
    setModalVisivel(false);
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        {secoes.map((secao) => (
          <View key={secao.titulo} style={styles.secaoContainer}>
            <View style={styles.secaoHeader}>
              <Text style={styles.secaoTitulo}>{secao.titulo}</Text>
              <TouchableOpacity 
                style={styles.addBtnSecao}
                onPress={() => abrirModalCadastro(secao.titulo)}
              >
                <Text style={styles.addBtnTexto}>+ Item</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.gridContainer}>
              {secao.data.map((item) => (
                <ProductCard 
                  key={item.id} 
                  produto={item} 
                  aoMudarPreco={atualizarPrecoItem} 
                />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* RODAPÉ FIXO - CALCULADORA DE TOTAL */}
      <View style={styles.rodapeFixo}>
        <View>
          <Text style={styles.rodapeLabel}>Total no Carrinho</Text>
          <Text style={styles.rodapeTotal}>R$ {totalAtual.toFixed(2)}</Text>
        </View>

        {totalAtual > 0 && (
          <View style={[
            styles.badgeDiferenca, 
            { backgroundColor: diferenca <= 0 ? '#E8F5E9' : '#FFEBEE' }
          ]}>
            <Text style={styles.badgeLabel}>
              {diferenca <= 0 ? 'Economia:' : 'Aumento:'}
            </Text>
            <Text style={[
              styles.badgeValor, 
              { color: diferenca <= 0 ? '#2E7D32' : '#C62828' }
            ]}>
              R$ {Math.abs(diferenca).toFixed(2)}
            </Text>
          </View>
        )}
      </View>

      {/* MODAL / CADASTRO DE ITEM */}
      <Modal visible={modalVisivel} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Adicionar em: {secaoSelecionada}</Text>
            <TextInput style={styles.inputModal} placeholder="Emoji (ex: 🥩)" value={emoji} onChangeText={setEmoji} />
            <TextInput style={styles.inputModal} placeholder="Nome do produto" value={nome} onChangeText={setNome} />
            <TextInput style={styles.inputModal} placeholder="Quantidade/Peso (ex: 1 kg)" value={peso} onChangeText={setPeso} />
            <TextInput style={styles.inputModal} placeholder="Preço Anterior (ex: 10.50)" keyboardType="numeric" value={preco} onChangeText={setPreco} />
            <View style={styles.modalBotoes}>
              <TouchableOpacity style={[styles.btnModal, styles.btnCancelar]} onPress={() => setModalVisivel(false)}>
                <Text style={styles.btnTextoCancelar}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btnModal, styles.btnSalvar]} onPress={adicionarProduto}>
                <Text style={styles.btnTextoSalvar}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 10,
    paddingBottom: 110, // Espaço para não cobrir os últimos cards com o rodapé
  },
  secaoContainer: { marginBottom: 20 },
  secaoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    paddingBottom: 6,
  },
  secaoTitulo: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  addBtnSecao: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2E7D32',
  },
  addBtnTexto: { fontSize: 12, fontWeight: 'bold', color: '#2E7D32' },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },

  // Estilos do Rodapé Fixo (Calculadora)
  rodapeFixo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 2,
    borderTopColor: '#2E7D32',
    paddingHorizontal: 24,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },
  rodapeLabel: { fontSize: 12, color: '#666', textTransform: 'uppercase', fontWeight: 'bold' },
  rodapeTotal: { fontSize: 24, fontWeight: 'bold', color: '#2E7D32' },
  badgeDiferenca: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: 'flex-end',
  },
  badgeLabel: { fontSize: 11, color: '#555', fontWeight: '600' },
  badgeValor: { fontSize: 16, fontWeight: 'bold' },

  // Estilos Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { width: '100%', backgroundColor: '#FFF', borderRadius: 16, padding: 20, elevation: 5 },
  modalTitulo: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  inputModal: { backgroundColor: '#F5F5F5', borderRadius: 8, paddingHorizontal: 12, height: 44, marginBottom: 10, borderWidth: 1, borderColor: '#DDD' },
  modalBotoes: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, gap: 10 },
  btnModal: { flex: 1, height: 44, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnCancelar: { backgroundColor: '#FFEBEE' },
  btnSalvar: { backgroundColor: '#2E7D32' },
  btnTextoCancelar: { color: '#C62828', fontWeight: 'bold' },
  btnTextoSalvar: { color: '#FFF', fontWeight: 'bold' },
});