import { yupResolver } from '@hookform/resolvers/yup';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import * as yup from 'yup';

import { adicionarProdutoAoCliente, buscarProdutosDoCliente } from '@/src/database/produtos-queries';

import Button from '../../components/Button';
import Input from '../../components/Input';

const produtoSchema = yup.object({
    nome: yup.string().required('O nome do produto é obrigatório'),
    preco: yup.number()
    .typeError('O preço deve ser um número')
    .positive('O preço deve ser maior que zero')
    .required('O preço é obrigatório'),
});

export default function ProdutosDoCliente() {
  const { id } = useLocalSearchParams();
  const clienteId = Number(id);

  const [produtos, setProdutos] = useState<any[]>([]);

  const { control, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(produtoSchema),
  });

  const carregarProdutos = async () => {
    const dados = await buscarProdutosDoCliente(clienteId);
    setProdutos(dados);
  };

  useEffect(() => {
    if (clienteId) {
      carregarProdutos();
    }
  }, [clienteId]);

  const onSubmit = async (data: any) => {
    try {
      await adicionarProdutoAoCliente(data.nome, data.preco, clienteId);
      Alert.alert('Sucesso', 'Produto vinculado ao cliente!');
      reset();
      carregarProdutos();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o produto.');
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Produtos do Cliente' }} />
      
      <View style={styles.form}>
        <Text style={styles.label}>Cadastrar Novo Produto</Text>
        
        <Controller
          control={control}
          name="nome"
          render={({ field: { onChange, value } }) => (
            <Input 
              placeholder="Nome do produto" 
              value={value} 
              onChangeText={onChange} 
            />
          )}
        />
        {errors.nome && <Text style={styles.error}>{errors.nome.message}</Text>}

        <Controller
          control={control}
          name="preco"
          render={({ field: { onChange, value } }) => (
            <Input 
              placeholder="Preço (ex: 150.50)" 
              keyboardType="numeric"
              value={value?.toString()} 
              onChangeText={onChange} 
            />
          )}
        />
        {errors.preco && <Text style={styles.error}>{errors.preco.message}</Text>}

       <Button label="Adicionar Produto" onPress={handleSubmit(onSubmit)} />
      </View>

      <Text style={styles.subtitle}>Produtos Vinculados:</Text>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.productName}>{item.nome}</Text>
            <Text style={styles.productPrice}>R$ {item.preco.toFixed(2)}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum produto cadastrado para este cliente.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  form: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 20, elevation: 2 },
  label: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  error: { color: 'red', fontSize: 12, marginBottom: 8, marginTop: -8 },
  subtitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', elevation: 1 },
  productName: { fontSize: 16 },
  productPrice: { fontSize: 16, fontWeight: 'bold', color: '#0a7ea4' },
  empty: { textAlign: 'center', marginTop: 20, color: '#666', fontStyle: 'italic' }
});
