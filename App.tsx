import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { 
  Appbar,
  Text,
  Card,
  Button,
  ActivityIndicator,
  Chip,
  Provider as PaperProvider,
  MD3LightTheme
} from 'react-native-paper';


function PokemonApp() {
  const [pokemon, setPokemon] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [contador, setContador] = useState(0); 

  
  const buscarPokemon = async (id: number = 25) => {
    try {
      setLoading(true);
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
      const dados = await resposta.json();
      setPokemon(dados);
      setContador(contador + 1); 
    } catch (erro) {
      console.log('Erro:', erro);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    buscarPokemon();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Cabeçalho */}
      <Appbar.Header>
        <Appbar.Content title="Pokemon" subtitle={`Buscas: ${contador}`} />
      </Appbar.Header>

      <ScrollView style={styles.conteudo}>
        {loading ? (
          <View style={styles.centralizado}>
            <ActivityIndicator size="large" />
            <Text style={{ marginTop: 10 }}>Carregando Pokémon...</Text>
          </View>
        ) : pokemon ? (
          <Card style={styles.cartao}>
            {/* Imagem do Pokémon */}
            <Card.Cover 
              source={{ uri: pokemon.sprites.front_default }} 
              style={styles.imagemPokemon}
            />
            
            <Card.Content>
              {/* Nome */}
              <Text style={styles.nomePokemon}>
                {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
              </Text>
              
              {/* ID */}
              <Text style={styles.idPokemon}>
                Nº {pokemon.id} | Altura: {pokemon.height / 10}m | Peso: {pokemon.weight / 10}kg
              </Text>

              {/* Botões para outros Pokémon */}
              <View style={styles.botoes}>
                <Button 
                  mode="contained" 
                  onPress={() => buscarPokemon(Math.floor(Math.random() * 151) + 1)}
                  style={{ margin: 5, flex: 1 }}
                  icon="shuffle"
                >
                  Aleatório
                </Button>
                
                <Button 
                  mode="outlined" 
                  onPress={() => buscarPokemon(25)} // Pikachu
                  style={{ margin: 5, flex: 1 }}
                  icon="lightning-bolt"
                >
                  Pikachu
                </Button>
              </View>

              {/* Tipos */}
              <Text style={styles.subtitulo}>Tipos:</Text>
              <View style={styles.tipos}>
                {pokemon.types.map((tipo: any, index: number) => (
                  <Chip key={index} style={styles.tipo} icon="star">
                    {tipo.type.name}
                  </Chip>
                ))}
              </View>

              {/* Habilidades */}
              <Text style={styles.subtitulo}>Habilidades:</Text>
              <View style={styles.tipos}>
                {pokemon.abilities.slice(0, 3).map((habilidade: any, index: number) => (
                  <Chip key={index} mode="outlined" style={styles.habilidade}>
                    {habilidade.ability.name}
                  </Chip>
                ))}
              </View>
            </Card.Content>
          </Card>
        ) : null}

        {/* Rodapé com informações */}
        <Card style={styles.infoCard}>
          <Card.Content>
            <Text style={styles.rodapeTitulo}>App desenvolvido por VM</Text>
            <Text style={styles.rodapeTexto}>
              Projeto de estudo React Native + TypeScript
            </Text>
            <Text style={styles.rodapeTexto}>
              Dados consumidos da PokéAPI
            </Text>
            <Text style={styles.rodapeTexto}>
              Para a disciplina: Coding Mobile
            </Text>
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

// App principal com providers
export default function App() {
  const tema = {
    ...MD3LightTheme,
    colors: {
      ...MD3LightTheme.colors,
      primary: '#FF6B6B', // Cor personalizada
      secondary: '#4ECDC4', // Outra cor personalizada
    }
  };

  return (
    <SafeAreaProvider>
      <PaperProvider theme={tema}>
        <PokemonApp />
      </PaperProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  conteudo: {
    flex: 1,
    padding: 16
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50
  },
  cartao: {
    marginBottom: 20,
    borderRadius: 12,
    elevation: 3
  },
  infoCard: {
    marginTop: 10,
    backgroundColor: '#e8f4fd',
    borderRadius: 10
  },
  imagemPokemon: {
    height: 220,
    resizeMode: 'contain',
    backgroundColor: '#fafafa',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12
  },
  nomePokemon: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
    color: '#333'
  },
  idPokemon: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 15,
    fontSize: 14
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginHorizontal: 5
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#444',
    marginTop: 10
  },
  tipos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 5
  },
  tipo: {
    margin: 4,
    backgroundColor: '#FFEAA7'
  },
  habilidade: {
    margin: 4,
    borderColor: '#74B9FF'
  },
  rodapeTitulo: {
    fontWeight: 'bold',
    marginBottom: 5
  },
  rodapeTexto: {
    fontSize: 12,
    color: '#666',
    marginTop: 3
  }
});