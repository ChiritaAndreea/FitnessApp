import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, Title } from 'react-native-paper';
import { Calendar } from 'react-native-calendars';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CalendarScreen() {
  const [selectedDate, setSelectedDate] = useState('');
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const loadSessions = async () => {
      const saved = await AsyncStorage.getItem('sessions');
      const parsed = saved ? JSON.parse(saved) : [];
      setSessions(parsed);
    };
    loadSessions();
  }, []);

  const markedDates = sessions.reduce((acc, session) => {
    acc[session.date] = { marked: true, dotColor: '#00e676' };
    return acc;
  }, {});

  const sessionsForDate = sessions.filter(s => s.date === selectedDate);

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Calendar Antrenamente</Title>

      <Calendar
        onDayPress={day => setSelectedDate(day.dateString)}
        markedDates={{
          ...markedDates,
          [selectedDate]: { selected: true, marked: true, selectedColor: '#6200ee' }
        }}
        theme={{
          calendarBackground: '#121212',
          dayTextColor: '#fff',
          monthTextColor: '#fff',
          textDisabledColor: '#666',
          arrowColor: '#fff',
        }}
      />

      {selectedDate ? (
        <View style={styles.results}>
          <Title style={styles.subtitle}>Sesiuni pentru {selectedDate}</Title>
          {sessionsForDate.length > 0 ? (
            <FlatList
              data={sessionsForDate}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <Card style={styles.card}>
                  <Card.Content>
                    <Text>{item.minutes} minute</Text>
                  </Card.Content>
                </Card>
              )}
            />
          ) : (
            <Text style={styles.noSessions}>Nicio sesiune înregistrată</Text>
          )}
        </View>
      ) : (
        <Text style={styles.noDate}>Selectează o zi</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, marginBottom: 20, textAlign: 'center' },
  subtitle: { marginTop: 20, fontSize: 18 },
  results: { marginTop: 10 },
  noSessions: { marginTop: 10, color: '#aaa', fontStyle: 'italic' },
  noDate: { marginTop: 20, textAlign: 'center', color: '#bbb' },
  card: { marginTop: 10 }
});
