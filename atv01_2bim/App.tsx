import React, { Component } from 'react';
import { StyleSheet, View, Text, FlatList, ScrollView, Pressable } from 'react-native';
import Disciplina, { DisciplinaData } from './src/components/Disciplina/Disciplina';

interface AppState {
  disciplinas: DisciplinaData[];
  exibirDetalhes: boolean;
}

class App extends Component<unknown, AppState> {
  constructor(props: unknown) {
    super(props);
    this.state = {
      exibirDetalhes: false,
      disciplinas: [
        { id: '1',  nome: 'Algoritmos e Lógica de Programação',   cargaHoraria: 80, semestre: 1 },
        { id: '2',  nome: 'Fundamentos de Sistemas de Informação', cargaHoraria: 40, semestre: 1 },
        { id: '3',  nome: 'Introdução à Programação Web',          cargaHoraria: 80, semestre: 1 },
        { id: '4',  nome: 'Banco de Dados I',                      cargaHoraria: 80, semestre: 2 },
        { id: '5',  nome: 'Programação Orientada a Objetos',       cargaHoraria: 80, semestre: 2 },
        { id: '6',  nome: 'Estruturas de Dados',                   cargaHoraria: 80, semestre: 2 },
        { id: '7',  nome: 'Desenvolvimento para Dispositivos Móveis', cargaHoraria: 67, semestre: 3 },
        { id: '8',  nome: 'Engenharia de Software',                cargaHoraria: 80, semestre: 3 },
        { id: '9',  nome: 'Sistemas Operacionais',                 cargaHoraria: 67, semestre: 3 },
        { id: '10', nome: 'Redes de Computadores',                 cargaHoraria: 80, semestre: 4 },
      ],
    };
    this.alternarDetalhes = this.alternarDetalhes.bind(this);
  }

  alternarDetalhes() {
    this.setState({ exibirDetalhes: !this.state.exibirDetalhes });
  }

  render() {
    const semestres = ['1º Semestre', '2º Semestre', '3º Semestre', '4º Semestre'];

    return (
      <View style={styles.container}>

        <View style={styles.header}>
          <Text style={styles.titulo}>Disciplinas do Curso</Text>
          <Text style={styles.subtitulo}>Análise e Desenvolvimento de Sistemas</Text>
        </View>

        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          style={styles.scrollSemestres}
          contentContainerStyle={styles.scrollConteudo}
        >
          {semestres.map((sem, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagTexto}>{sem}</Text>
            </View>
          ))}
        </ScrollView>

        <Pressable style={styles.botao} onPress={this.alternarDetalhes}>
          <Text style={styles.botaoTexto}>
            {this.state.exibirDetalhes ? 'Ocultar Detalhes' : 'Mostrar Detalhes'}
          </Text>
        </Pressable>

        <FlatList
          data={this.state.disciplinas}
          renderItem={({ item }) => (
            <Disciplina data={item} exibirDetalhes={this.state.exibirDetalhes} />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.lista}
        />

      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  header: {
    paddingTop: 56,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitulo: {
    fontSize: 13,
    color: '#aaa',
    marginTop: 4,
  },
  scrollSemestres: {
    backgroundColor: '#16213e',
    maxHeight: 52,
  },
  scrollConteudo: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  tag: {
    backgroundColor: '#0f3460',
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 32,
    marginRight: 8,
    justifyContent: 'center',
  },
  tagTexto: {
    color: '#e94560',
    fontSize: 13,
    fontWeight: '600',
  },
  botao: {
    backgroundColor: '#e94560',
    marginHorizontal: 16,
    marginVertical: 14,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  lista: {
    paddingBottom: 24,
  },
});

export default App;
