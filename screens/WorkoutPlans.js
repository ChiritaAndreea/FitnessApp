import React, { useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text, Title, Button, Card } from 'react-native-paper';

const plans = [
  {
    title: 'Cardio',
    description: 'Antrenamente cardio precum alergare, bicicletă, înot. Îmbunătățesc sănătatea inimii și ard caloriile.',
    image: 'https://img.freepik.com/free-vector/cardio-workout-concept-illustration_114360-7491.jpg'
  },
  {
    title: 'Forță',
    description: 'Antrenamente cu greutăți sau greutatea corpului. Crește masa musculară și forța.',
    image: 'https://img.freepik.com/free-vector/fitness-concept-illustration_114360-2918.jpg'
  },
  {
    title: 'Flexibilitate',
    description: 'Exerciții de întindere sau stretching pentru mobilitate și prevenirea accidentărilor.',
    image: 'https://img.freepik.com/free-vector/stretching-exercise-illustration_114360-7211.jpg'
  },
  {
    title: 'HIIT',
    description: 'High-Intensity Interval Training – sesiuni scurte și intense, excelente pentru arderea grăsimilor.',
    image: 'https://img.freepik.com/free-vector/high-intensity-interval-training-concept-illustration_114360-7612.jpg'
  },
  {
    title: 'Yoga',
    description: 'Exerciții pentru echilibru, respirație și relaxare. Ideal pentru reducerea stresului.',
    image: 'https://img.freepik.com/free-vector/yoga-concept-illustration_114360-3813.jpg'
  }
];

export default function WorkoutPlans() {
  const [index, setIndex] = useState(0);
  const plan = plans[index];

  const next = () => {
    if (index < plans.length - 1) setIndex(index + 1);
  };

  const previous = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Title title={plan.title} titleStyle={styles.cardTitle} />
        <Card.Content>
          <Image source={{ uri: plan.image }} style={styles.image} />
          <Text style={styles.description}>{plan.description}</Text>
        </Card.Content>
      </Card>

      <View style={styles.navButtons}>
        <Button
          mode="outlined"
          icon="arrow-left"
          onPress={previous}
          disabled={index === 0}
        >
          Înapoi
        </Button>
        <Button
          mode="outlined"
          icon="arrow-right"
          onPress={next}
          disabled={index === plans.length - 1}
        >
          Înainte
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  card: { padding: 10 },
  cardTitle: { fontSize: 24, textAlign: 'center' },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginVertical: 15,
    borderRadius: 10
  },
  description: { fontSize: 16, textAlign: 'center', color: '#444' },
  navButtons: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
});
