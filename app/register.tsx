import React from 'react';
import { SafeAreaView, StyleSheet, View, Text } from 'react-native';
import RegisterForm from '../components/RegisterForm';

export default function RegisterScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Registro</Text>
        <Text style={styles.subtitle}>Crea una cuenta para empezar a usar la app</Text>
      </View>
      <RegisterForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    color: '#666',
  },
});
