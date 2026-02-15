import React, { useState, useRef } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Button, Title, Card } from 'react-native-paper';

const formatTime = (time) => {
  const ms = time % 1000;
  const sec = Math.floor((time / 1000) % 60);
  const min = Math.floor((time / 60000) % 60);
  const hr = Math.floor(time / 3600000);

  return `${hr.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}.${Math.floor(ms / 10)
    .toString()
    .padStart(2, '0')}`;
};

export default function TimerScreen() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  const startTimer = () => {
    if (!running) {
      setRunning(true);
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setTime(0);
    setLaps([]);
  };

  const addLap = () => {
    setLaps([...laps, time]);
  };

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Cronometru</Title>
      <Text style={styles.timer}>{formatTime(time)}</Text>

      <View style={styles.buttons}>
        <Button icon="play" mode="contained" onPress={startTimer} disabled={running} style={styles.button}>
          Start
        </Button>
        <Button icon="pause" mode="contained" onPress={pauseTimer} disabled={!running} style={styles.button}>
          Pauză
        </Button>
        <Button icon="plus" mode="contained" onPress={addLap} disabled={!running} style={styles.button}>
          Lap
        </Button>
        <Button icon="refresh" mode="outlined" onPress={resetTimer} style={styles.button}>
          Reset
        </Button>
      </View>

      <FlatList
        data={laps}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Text>Tur {index + 1}: {formatTime(item)}</Text>
            </Card.Content>
          </Card>
        )}
        style={styles.lapList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  timer: { fontSize: 36, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10
  },
  button: {
    margin: 5
  },
  card: {
    marginVertical: 5
  },
  lapList: {
    marginTop: 20
  }
});
