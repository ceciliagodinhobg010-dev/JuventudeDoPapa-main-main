
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { dbService } from './data/database';

export default function Login({ navigation }: any) {
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Atenção', 'Preencha o e-mail e a senha.');
      return;
    }

    try {
      setCarregando(true);

      const usuario = await dbService.login(
        email.trim().toLowerCase(),
        senha
      );

      if (usuario) {
        navigation.replace('ConfiguracaoLiturgica', { usuario });
      } else {
        Alert.alert('Login inválido', 'E-mail ou senha incorretos.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível realizar o login.');
      console.log(error);
    } finally {
      setCarregando(false);
    }
  }

  async function cadastrar() {
    if (!nome.trim() || !email.trim() || !senha.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('E-mail inválido', 'Informe um e-mail válido.');
      return;
    }

    if (senha.length < 6) {
      Alert.alert('Senha inválida', 'A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    try {
      setCarregando(true);

      await dbService.createUser(
        nome.trim(),
        email.trim().toLowerCase(),
        senha
      );

      Alert.alert(
        'Cadastro realizado!',
        'Sua conta foi criada com sucesso. Faça login para continuar.',
        [
          {
            text: 'Ir para o Login',
            onPress: () => {
              setModoCadastro(false);
              setNome('');
              setSenha('');
              // Mantém o e-mail preenchido para o usuário só digitar a senha
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Não foi possível cadastrar',
        'Este e-mail já pode estar cadastrado. Tente outro.'
      );
      console.log(error);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar backgroundColor="#FFFDF8" barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topo}>
          <View style={styles.logo}>
            <Ionicons name="sunny" size={35} color="#E9BD3F" />
            <View style={styles.logoCruz}>
              <Ionicons name="add" size={23} color="#FFFFFF" />
            </View>
          </View>

          <Text style={styles.titulo}>Juventude do Papa</Text>
          <Text style={styles.subtitulo}>
            Uma juventude que caminha com Cristo.
          </Text>
        </View>

        <View style={styles.decoracao}>
          <View style={[styles.bolinha, styles.azul]} />
          <View style={[styles.bolinha, styles.vermelha]} />
          <View style={[styles.bolinha, styles.amarela]} />
          <View style={[styles.bolinha, styles.verde]} />
        </View>

        <View style={styles.card}>
          <Text style={styles.tituloCard}>
            {modoCadastro ? 'Crie sua conta' : 'Que bom ter você aqui!'}
          </Text>

          <Text style={styles.descricao}>
            {modoCadastro
              ? 'Faça parte dessa caminhada de fé.'
              : 'Entre e continue sua caminhada de fé.'}
          </Text>

          {modoCadastro && (
            <View style={styles.campo}>
              <Text style={styles.label}>Nome</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={20} color="#315FA8" />
                <TextInput
                  style={styles.input}
                  placeholder="Seu nome"
                  placeholderTextColor="#999999"
                  value={nome}
                  onChangeText={setNome}
                  autoCapitalize="words"
                />
              </View>
            </View>
          )}

          <View style={styles.campo}>
            <Text style={styles.label}>E-mail</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#315FA8" />
              <TextInput
                style={styles.input}
                placeholder="seuemail@email.com"
                placeholderTextColor="#999999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>

          <View style={styles.campo}>
            <Text style={styles.label}>Senha</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#315FA8" />

              <TextInput
                style={styles.input}
                placeholder="Digite sua senha"
                placeholderTextColor="#999999"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={!mostrarSenha}
                autoCapitalize="none"
              />

              <TouchableOpacity
                onPress={() => setMostrarSenha(!mostrarSenha)}
              >
                <Ionicons
                  name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
                  size={21}
                  color="#777777"
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.botao}
            onPress={modoCadastro ? cadastrar : entrar}
            disabled={carregando}
          >
            <Text style={styles.textoBotao}>
              {carregando
                ? 'Aguarde...'
                : modoCadastro
                  ? 'Criar minha conta'
                  : 'Entrar'}
            </Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.divisor}>
            <View style={styles.linha} />
            <Text style={styles.ou}>OU</Text>
            <View style={styles.linha} />
          </View>

          <TouchableOpacity
            onPress={() => {
              setModoCadastro(!modoCadastro);
              setNome('');
              setEmail('');
              setSenha('');
            }}
          >
            <Text style={styles.alternativa}>
              {modoCadastro
                ? 'Já possui uma conta? Entre aqui'
                : 'Ainda não tem conta? Cadastre-se'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.rodape}>
          <Text style={styles.frase}>
            “Todos para Cristo, todos com Cristo, todos como Cristo.”
          </Text>
          <Text style={styles.credito}>Juventude do Papa • 2026</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF8',
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 35,
  },
  topo: {
    alignItems: 'center',
    marginBottom: 22,
  },
  logo: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: '#315FA8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    position: 'relative',
  },
  logoCruz: {
    position: 'absolute',
    right: -5,
    bottom: -4,
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: '#E45B58',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 27,
    fontWeight: '800',
    color: '#315FA8',
  },
  subtitulo: {
    fontSize: 13,
    color: '#777777',
    marginTop: 6,
  },
  decoracao: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 9,
    marginBottom: 22,
  },
  bolinha: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  azul: {
    backgroundColor: '#315FA8',
  },
  vermelha: {
    backgroundColor: '#E45B58',
  },
  amarela: {
    backgroundColor: '#E9BD3F',
  },
  verde: {
    backgroundColor: '#57966D',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 24,
    shadowColor: '#315FA8',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.09,
    shadowRadius: 12,
    elevation: 4,
  },
  tituloCard: {
    fontSize: 23,
    fontWeight: '800',
    color: '#263D5B',
    marginBottom: 7,
  },
  descricao: {
    fontSize: 14,
    color: '#858585',
    marginBottom: 25,
  },
  campo: {
    marginBottom: 17,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#344966',
    marginBottom: 8,
  },
  inputContainer: {
    height: 53,
    borderWidth: 1,
    borderColor: '#E4E9F0',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    backgroundColor: '#FAFBFD',
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#263D5B',
    height: '100%',
  },
  botao: {
    height: 54,
    backgroundColor: '#315FA8',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 8,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  divisor: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 22,
    gap: 12,
  },
  linha: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8E8E8',
  },
  ou: {
    fontSize: 11,
    color: '#999999',
    fontWeight: '700',
  },
  alternativa: {
    textAlign: 'center',
    color: '#315FA8',
    fontSize: 14,
    fontWeight: '700',
  },
  rodape: {
    alignItems: 'center',
    marginTop: 27,
  },
  frase: {
    color: '#65758A',
    fontSize: 12,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 19,
  },
  credito: {
    color: '#AAAAAA',
    fontSize: 11,
    marginTop: 10,
  },
});
