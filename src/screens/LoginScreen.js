import { useState } from 'react';
import {
    ActivityIndicator,
    Button,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput
} from 'react-native';
import { useAuth } from '../hooks/useAuth';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth(); // Prendiamo la funzione signIn dal contesto

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    const result = await signIn(username, password);
    setLoading(false);

    if (!result.success) {
      setError(result.error || 'Errore di login');
    }
    // Se il login ha successo, non dobbiamo fare nulla.
    // L'AppNavigator rileverà il cambio di 'token' e ci sposterà
    // automaticamente alla schermata principale.
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {loading ? (
        <ActivityIndicator style={styles.activity} size="large" color="#c00" />
      ) : (
        <Button title="Accedi" onPress={handleLogin} color="#c00" />
      )}

      {error && <Text style={styles.errorText}>{error}</Text>}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    height: 45,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  errorText: {
    marginTop: 10,
    color: 'red',
    textAlign: 'center',
  },
  activity: {
    marginVertical: 10, // Spazio equivalente al bottone
  },
});