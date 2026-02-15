import React, { useState } from 'react';
import { View, TextInput, FlatList, StyleSheet, Dimensions } from 'react-native';
import { Text, Title, Button, Card } from 'react-native-paper';
import { LineChart } from 'react-native-chart-kit';

export default function WorkoutHistoryScreen() {
  const [sessions, setSessions] = useState([]);
  const [minutes, setMinutes] = useState('');

  const addSession = () => {
    const mins = parseInt(minutes);
    if (!isNaN(mins) && mins > 0) {
      const newSession = {
        id: Date.now().toString(),
        minutes: mins,
        date: new Date().toLocaleDateString()
      };
      setSessions([...sessions, newSession]);
      setMinutes('');
    }
  };

  const deleteSession = (id) => {
    setSessions(sessions.filter(session => session.id !== id));
  };

  const dates = sessions.map(s => s.date);
  const minutesData = sessions.map(s => s.minutes);

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Istoric Antrenamente</Title>
      <Text style={styles.subtitle}>Sesiuni înregistrate: {sessions.length}</Text>

      <TextInput
        placeholder="Timp în minute"
        value={minutes}
        onChangeText={setMinutes}
        keyboardType="numeric"
        style={styles.input}
      />

      <Button mode="contained" icon="plus-circle" onPress={addSession} style={styles.button}>
        Adaugă sesiune
      </Button>

      {sessions.length >= 2 && (
        <LineChart
          data={{
            labels: dates,
            datasets: [{ data: minutesData }]
          }}
          width={Dimensions.get('window').width - 40}
          height={220}
          yAxisSuffix=" min"
          chartConfig={{
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            color: () => `#6200ee`,
            labelColor: () => '#333',
            strokeWidth: 2,
            propsForDots: {
              r: '4',
              strokeWidth: '2',
              stroke: '#6200ee'
            }
          }}
          bezier
          style={styles.chart}
        />
      )}

      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Title>{item.minutes} min</Title>
              <Text>{item.date}</Text>
            </Card.Content>
            <Card.Actions>
              <Button icon="delete" onPress={() => deleteSession(item.id)}>Șterge</Button>
            </Card.Actions>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 10 },
  subtitle: { fontSize: 16, marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10
  },
  button: { marginBottom: 20 },
  chart: { borderRadius: 10, marginBottom: 20 },
  card: { marginBottom: 10 }
});
