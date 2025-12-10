import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../hooks/useAuth';

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await login(email, password);
      // navigate to main tabs after successful login
      router.replace('/(tabs)' as any);
    } catch (err: any) {
      const message = err?.message || 'Error en autenticación';
      Alert.alert('Error', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Correo</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="correo@ejemplo.com"
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={styles.label}>Contraseña</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="********"
        secureTextEntry
        style={styles.input}
      />

      {loading ? (
        <ActivityIndicator />
      ) : (
        <Button title="Entrar" onPress={handleSubmit} />
      )}

      <View style={styles.row}>
        <Text style={styles.ask}>¿No tienes cuenta?</Text>
        <Text style={styles.link} onPress={() => router.push('/register' as any)}>
          Registrarse
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },
  label: {
    marginBottom: 6,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    marginTop: 12,
    alignItems: 'center',
  },
  ask: {
    color: '#666',
    marginRight: 8,
  },
  link: {
    color: '#0066cc',
    fontWeight: '600',
  },
});
