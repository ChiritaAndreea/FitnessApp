import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, ProgressBar, Title, IconButton, Card } from 'react-native-paper';

export default function StepCounter() {
  const [steps, setSteps] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const goal = 10000;

  const handleAddSteps = () => {
    if (disabled) return;

    const newSteps = steps + 100;
    setSteps(newSteps);
    setDisabled(true);

    setTimeout(() => {
      setDisabled(false);
    }, 1000);
  };

  const progress = Math.min(steps / goal, 1);

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Contor de Pași</Title>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.stepText}>{steps} / {goal} pași</Text>
          <ProgressBar progress={progress} color="#00c853" style={styles.progress} />
        </Card.Content>
        <Card.Actions>
          <Button
            mode="contained"
            icon="walk"
            onPress={handleAddSteps}
            disabled={disabled}
          >
            +100 Pași
          </Button>
        </Card.Actions>
      </Card>

      {disabled && <Text style={styles.warning}>Așteaptă 1 sec...</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  stepText: { fontSize: 18, marginBottom: 15, textAlign: 'center' },
  progress: { height: 10, borderRadius: 5 },
  warning: { color: 'red', textAlign: 'center', marginTop: 10 },
  card: { padding: 10 }
});
