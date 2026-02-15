import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, TextInput, Button, Title, Card } from 'react-native-paper';

export default function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;

    if (!isNaN(w) && !isNaN(h) && h > 0) {
      const bmiValue = w / (h * h);
      setBmi(bmiValue.toFixed(2));

      if (bmiValue < 18.5) setCategory('Subponderal');
      else if (bmiValue < 25) setCategory('Normal');
      else if (bmiValue < 30) setCategory('Supraponderal');
      else setCategory('Obez');
    } else {
      setBmi(null);
      setCategory('Date invalide');
    }
  };

  return (
    <View style={styles.container}>
      <Title style={styles.title}>Calculator IMC</Title>

      <TextInput
        label="Greutate (kg)"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
        mode="outlined"
        style={styles.input}
      />
      <TextInput
        label="Înălțime (cm)"
        keyboardType="numeric"
        value={height}
        onChangeText={setHeight}
        mode="outlined"
        style={styles.input}
      />

      <Button mode="contained" icon="calculator" onPress={calculateBMI} style={styles.button}>
        Calculează IMC
      </Button>

      {bmi && (
        <Card style={styles.resultCard}>
          <Card.Content>
            <Text style={styles.resultText}>IMC: {bmi}</Text>
            <Text style={styles.category}>Categorie: {category}</Text>
          </Card.Content>
        </Card>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  input: { marginBottom: 10 },
  button: { marginTop: 10, marginBottom: 20 },
  resultCard: { marginTop: 20, padding: 10 },
  resultText: { fontSize: 22, textAlign: 'center' },
  category: { fontSize: 18, textAlign: 'center', color: '#666' }
});
