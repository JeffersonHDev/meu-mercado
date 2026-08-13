import React from 'react';
import { StyleSheet, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import Header from './src/components/Header';
import SearchBar from './src/components/SearchBar';
import Categories from './src/components/Categories';
import ProductList from './src/components/ProductList';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header nomeUsuario="João" />
        <SearchBar />
        <Categories />
        <ProductList />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
});