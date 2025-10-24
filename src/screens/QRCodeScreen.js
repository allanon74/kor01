import React, { useState, useEffect } from 'react';
// Importa i componenti base da 'react-native'
import { View, Text, Button, StyleSheet, Modal, Platform } from 'react-native';
// Importa SafeAreaView dal context
import { SafeAreaView } from 'react-native-safe-area-context';
// Importa Camera e l'hook per i permessi da 'expo-camera'
import { Camera, useCameraPermissions } from 'expo-camera';
// Importa WebView (con le parentesi graffe)
import { WebView } from 'react-native-webview';
// Importa il tuo hook per l'autenticazione
import { useAuth } from '../hooks/useAuth';

export default function QRCodeScreen() {
  // Chiama l'hook per i permessi direttamente
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [scannerVisible, setScannerVisible] = useState(false);
  const [webViewUrl, setWebViewUrl] = useState(null);
  const { token } = useAuth(); // Recupera il token dal contesto

  // 1. Controlla lo stato dei permessi
  if (!permission) {
    // I permessi sono ancora in fase di caricamento
    return <View />;
  }

  if (!permission.granted) {
    // L'utente non ha ancora concesso i permessi
    return (
      <View style={styles.container}>
        <Text style={styles.description}>
          Abbiamo bisogno del tuo permesso per usare la fotocomera.
        </Text>
        <Button onPress={requestPermission} title="Concedi Permesso" color="#c00" />
      </View>
    );
  }

  // 2. Funzione chiamata quando un QR code viene letto
  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    setScannerVisible(false); // Chiude la modal dello scanner
    
    // Costruisce l'URL come da specifiche
    const url = `https://www.k-o-r-35.it/oggetti/qr/${data}/`;
    console.log(`Valore letto: ${data}. URL caricato: ${url}`);
    
    // Imposta l'URL per aprire la modal della WebView
    setWebViewUrl(url);
  };

  // Funzione per chiudere la WebView e resettare lo stato dello scanner
  const closeWebView = () => {
    setWebViewUrl(null);
    setScanned(false); // Permette una nuova scansione
  };

  // 3. UI Principale della scheda QR
  return (
    <View style={styles.container}>
      <Text style={styles.description}>
        Premi il pulsante per avviare la scansione di un QR code.
      </Text>
      <Button
        title={'Avvia Scanner QR'}
        onPress={() => setScannerVisible(true)}
        color="#c00"
      />

      {/* MODAL 1: Lo Scanner (usa <Camera>) */}
      <Modal
        visible={scannerVisible}
        animationType="slide"
        onRequestClose={() => setScannerVisible(false)}
      >
        <View style={styles.scannerContainer}>
          <Camera
            onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
            style={StyleSheet.absoluteFillObject} // Riempie l'intera modal
          />
          {/* Bottone per annullare la scansione */}
          <View style={styles.scannerButton}>
            <Button title="Annulla" onPress={() => setScannerVisible(false)} />
          </View>
        </View>
      </Modal>

      {/* MODAL 2: La WebView (usa <SafeAreaView> e <WebView>) */}
      <Modal
        visible={!!webViewUrl} // Visibile solo se webViewUrl non è null
        animationType="slide"
        onRequestClose={closeWebView}
      >
        <SafeAreaView style={styles.webviewContainer}>
          <WebView
            source={{
              uri: webViewUrl,
              // QUI INIETTIAMO IL TOKEN DI AUTENTICAZIONE
              headers: {
                Authorization: `Token ${token}`,
              },
            }}
            style={{ flex: 1 }}
          />
          {/* Bottone per chiudere la WebView */}
          <Button title="Chiudi" onPress={closeWebView} color="#c00" />
        </SafeAreaView>
      </Modal>
    </View>
  );
}

// Definizioni degli Stili
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  scannerContainer: {
    flex: 1,
    backgroundColor: 'black',
  },
  scannerButton: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    paddingHorizontal: 50,
    // Sfondo semi-trasparente per leggibilità su iOS
    backgroundColor: Platform.OS === 'ios' ? 'rgba(255,255,255,0.7)' : 'transparent',
    paddingBottom: Platform.OS === 'ios' ? 20 : 0, // Padding per la home bar di iOS
  },
  webviewContainer: {
    flex: 1, // Assicura che SafeAreaView riempia la modal
  },
});