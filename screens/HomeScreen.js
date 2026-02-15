import React, { useState, useEffect } from 'react';
import { FlatList, StyleSheet, Alert } from 'react-native';
import { Text, TextInput, Button, Card, Title, Paragraph, ProgressBar } from 'react-native-paper';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

const quotes = [
  'Astăzi este o zi perfectă pentru mișcare!',
  '15 minute de antrenament sunt mai bune decât nimic!',
  'Ai grijă de corpul tău – e singurul loc în care trăiești!',
  'Fă-o pentru tine, nu pentru alții.',
  'Progresul vine cu pași mici, dar constanți.'
];

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function HomeScreen() {
  const [workouts, setWorkouts] = useState([]);
  const [inputMinutes, setInputMinutes] = useState('');
  const [quote, setQuote] = useState('');
  const dailyGoal = 60;

  useEffect(() => {
    loadWorkouts();
    pickRandomQuote();
  }, []);

  const loadWorkouts = async () => {
    const saved = await AsyncStorage.getItem('sessions');
    const parsed = saved ? JSON.parse(saved) : [];
    setWorkouts(parsed);
  };

  const pickRandomQuote = () => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(random);
  };

  const addWorkout = async () => {
    const minutes = parseInt(inputMinutes);
    const date = new Date().toISOString().slice(0, 10);

    if (!isNaN(minutes) && minutes > 0) {
      const newSession = { id: Date.now().toString(), minutes, date };

      const existing = await AsyncStorage.getItem('sessions');
      const parsed = existing ? JSON.parse(existing) : [];
      const updated = [...parsed, newSession];

      await AsyncStorage.setItem('sessions', JSON.stringify(updated));
      setWorkouts(updated);
      setInputMinutes('');
    }
  };

  const deleteWorkout = async (id) => {
    const filtered = workouts.filter(w => w.id !== id);
    setWorkouts(filtered);
    await AsyncStorage.setItem('sessions', JSON.stringify(filtered));
  };

  const scheduleReminder = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permisiune necesară', 'Activează permisiunile pentru notificări.');
      return;
    }

    await Notifications.cancelAllScheduledNotificationsAsync();

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Timp de antrenament 💪',
        body: 'Nu uita să te antrenezi astăzi!',
      },
      trigger: {
        hour: 18,
        minute: 0,
        repeats: true,
      },
    });

    Alert.alert('Reminder activat', 'Veți primi o notificare zilnică la ora 18:00.');
  };

  const totalMinutes = workouts.reduce((acc, curr) => acc + curr.minutes, 0);
  const progress = Math.min(totalMinutes / dailyGoal, 1);

  return (
    <FlatList
      ListHeaderComponent={
        <>
          <Title style={styles.title}>Antrenamentele tale</Title>

          <Card style={styles.motivationCard}>
            <Card.Content>
              <Text style={styles.quoteText}>💬 {quote}</Text>
              <Button mode="text" onPress={pickRandomQuote}>Alt mesaj</Button>
            </Card.Content>
          </Card>

          <Card style={styles.progressCard}>
            <Card.Content>
              <Text style={styles.progressText}>Progres zilnic: {totalMinutes} / {dailyGoal} min</Text>
              <ProgressBar progress={progress} color={progress >= 1 ? '#00e676' : '#ffb300'} style={styles.progressBar} />
            </Card.Content>
          </Card>

          <TextInput
            label="Timp în minute"
            value={inputMinutes}
            onChangeText={setInputMinutes}
            keyboardType="numeric"
            style={styles.input}
            mode="outlined"
          />

          <Button icon="plus-circle" mode="contained" onPress={addWorkout} style={styles.addButton}>
            Adaugă antrenament
          </Button>
        </>
      }
      data={workouts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <Card.Content>
            <Title>{item.minutes} minute</Title>
            <Paragraph>{item.date}</Paragraph>
          </Card.Content>
          <Card.Actions>
            <Button icon="delete" onPress={() => deleteWorkout(item.id)}>Șterge</Button>
          </Card.Actions>
        </Card>
      )}
      ListFooterComponent={
        <Button icon="alarm" mode="outlined" onPress={scheduleReminder} style={styles.reminderButton}>
          Activează reminder zilnic
        </Button>
      }
    />
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 26, margin: 20, textAlign: 'center' },
  input: { marginHorizontal: 20, marginBottom: 10 },
  addButton: { marginHorizontal: 20, marginBottom: 20 },
  card: { marginHorizontal: 20, marginBottom: 15 },
  reminderButton: { margin: 20 },
  progressCard: { marginHorizontal: 20, marginBottom: 20, padding: 10 },
  motivationCard: { marginHorizontal: 20, marginBottom: 20, padding: 10 },
  progressText: { marginBottom: 10, fontSize: 16 },
  progressBar: { height: 10, borderRadius: 5 },
  quoteText: { fontStyle: 'italic', fontSize: 16, marginBottom: 10 }
});
