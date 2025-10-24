import * as SecureStore from 'expo-secure-store';
import { createContext, useEffect, useState } from 'react';
import api from '../api/client'; // Importiamo la nostra istanza Axios

// 1. Creiamo il Contesto
const AuthContext = createContext(null);

// 2. Creiamo il "Provider" (il componente che fornirà i dati)
const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Per controllare il token all'avvio

  // Controlla se un token è già salvato all'avvio dell'app
  useEffect(() => {
    const loadToken = async () => {
      try {
        const storedToken = await SecureStore.getItemAsync('userToken');
        if (storedToken) {
          setToken(storedToken);
        }
      } catch (e) {
        console.error("AuthContext: Failed to load token", e);
      }
      setIsLoading(false);
    };
    loadToken();
  }, []);

  // Funzione di Login
  const signIn = async (username, password) => {
    try {
      const response = await api.post('/auth/', {
        username: username,
        password: password,
      });

      // Assumiamo che il backend risponda con { "token": "..." }
      const { token: newToken } = response.data;

      if (newToken) {
        await SecureStore.setItemAsync('userToken', newToken);
        setToken(newToken);
        return { success: true };
      }
      // Se la chiamata va a buon fine ma non c'è token
      return { success: false, error: 'Token non ricevuto dal server' };

    } catch (error) {
      console.error("AuthContext: Login failed", error);
      return { success: false, error: 'Credenziali non valide o errore di rete' };
    }
  };

  // Funzione di Logout
  const signOut = async () => {
    try {
      await SecureStore.deleteItemAsync('userToken');
      setToken(null);
    } catch (e) {
      console.error("AuthContext: Failed to sign out", e);
    }
  };

  // 3. Forniamo i valori a tutti i "figli"
  return (
    <AuthContext.Provider value={{ token, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
