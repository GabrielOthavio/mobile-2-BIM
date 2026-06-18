import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export type DisciplinaData = {
  id: string;
  nome: string;
  cargaHoraria: number;
  semestre: number;
};

interface DisciplinaProps {
  data: DisciplinaData;
  exibirDetalhes: boolean;
}

class Disciplina extends Component<DisciplinaProps> {
  render() {
    const { data, exibirDetalhes } = this.props;
    return (
      <View style={styles.card}>
        <Text style={styles.nome}>{data.nome}</Text>
        {exibirDetalhes && (
          <View style={styles.detalhes}>
            <Text style={styles.detalheTexto}>Carga: {data.cargaHoraria}h</Text>
            <Text style={styles.detalheTexto}>{data.semestre}º Semestre</Text>
          </View>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 2,
  },
  nome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  detalhes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  detalheTexto: {
    fontSize: 14,
    color: '#666',
  },
});

export default Disciplina;
