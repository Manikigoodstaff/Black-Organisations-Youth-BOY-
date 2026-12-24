import React from 'react';
import { SafeAreaView, ScrollView, Text, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const modules = [
  'Municipal monitoring',
  'Community incident reporting',
  'Ward coordination',
  'Infrastructure project tracking',
  'Evidence and documents',
  'Youth employment and skills',
];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.brand}>BLACK ORGANISATIONS YOUTH · BOY</Text>
          <Text style={styles.title}>Governance & Municipal Coordination</Text>
          <Text style={styles.subtitle}>National platform · Emfuleni and Sedibeng pilot</Text>
        </View>
        <View style={styles.panel}>
          <Text style={styles.heading}>Welcome to BOY Governance</Text>
          <Text style={styles.body}>The mobile application will support community reporting, municipal monitoring and stakeholder coordination.</Text>
          <Text style={styles.heading}>Platform modules</Text>
          {modules.map((item) => <View key={item} style={styles.item}><Text style={styles.itemText}>•  {item}</Text></View>)}
          <Text style={styles.note}>Starter screen only. Secure sign-in, API connection, offline reporting and evidence uploads are implementation tasks before pilot use.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f4f6f8' },
  container: { padding: 16, gap: 16 },
  header: { backgroundColor: '#173748', padding: 22, borderRadius: 16 },
  brand: { color: '#e2bd69', fontWeight: '700', fontSize: 12, marginBottom: 14 },
  title: { color: '#fff', fontSize: 26, fontWeight: '800' },
  subtitle: { color: '#d7e3e8', marginTop: 10, lineHeight: 20 },
  panel: { backgroundColor: '#fff', borderRadius: 14, padding: 18, gap: 12 },
  heading: { color: '#173748', fontWeight: '800', fontSize: 18, marginTop: 6 },
  body: { color: '#52636d', lineHeight: 22 },
  item: { borderBottomWidth: 1, borderBottomColor: '#edf0f2', paddingVertical: 10 },
  itemText: { color: '#173748', fontWeight: '600' },
  note: { color: '#637680', fontSize: 12, lineHeight: 18, marginTop: 12 },
});
