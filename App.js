
import 'react-native-gesture-handler';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  Alert,
  StyleSheet
} from 'react-native';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();

// Main Screen
function MainScreen({ navigation }) {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [result, setResult] = useState(null);

  function calculatePay() {
    if (!hours.trim() || !rate.trim() || !taxRate.trim()) {
      Alert.alert('Please enter all values');
      return;
    }

    const h = Number(hours);
    const r = Number(rate);
    const t = Number(taxRate);

    if (
      !Number.isFinite(h) ||
      !Number.isFinite(r) ||
      !Number.isFinite(t) ||
      h < 0 || r < 0 || t < 0 || t > 1
    ) {
      Alert.alert('Please enter valid values');
      return;
    }

    let pay = 0;
    let overtimePay = 0;

    if (h <= 40) {
      pay = h * r;
    } else {
      pay = 40 * r;
      overtimePay = (h - 40) * r * 1.5;
    }

    const totalPay = pay + overtimePay;
    const tax = pay * t;

    setResult({ pay, overtimePay, totalPay, tax });
  }

  return (
    <ScrollView style={styles.container}
      contentContainerStyle={styles.content}>

      <Text style={styles.title}>Pay Calculator</Text>

      <Text style={styles.label}>Hours Worked</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter hours"
        keyboardType="numeric"
        value={hours}
        onChangeText={setHours}
      />

      <Text style={styles.label}>Hourly Rate ($)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter hourly rate"
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
      />

      <Text style={styles.label}>Tax Rate</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: 0.15"
        keyboardType="numeric"
        value={taxRate}
        onChangeText={setTaxRate}
      />

      <Button
        title="Calculate"
        color="#C90012"
        onPress={calculatePay}
      />

      {result !== null && (
        <View style={styles.results}>
          <Text style={styles.resultTitle}>Results</Text>

          <Text style={styles.resultText}>
            Pay: ${result.pay.toFixed(2)}
          </Text>

          <Text style={styles.resultText}>
            Overtime Pay: ${result.overtimePay.toFixed(2)}
          </Text>

          <Text style={styles.resultText}>
            Total Pay: ${result.totalPay.toFixed(2)}
          </Text>

          <Text style={styles.resultText}>
            Tax: ${result.tax.toFixed(2)}
          </Text>
        </View>
      )}

      <View style={styles.aboutButton}>
        <Button
          title="About"
          color="#C90012"
          onPress={() => navigation.navigate('About')}
        />
      </View>

    </ScrollView>
  );
}

// About Screen
function AboutScreen({ navigation }) {
  return (
    <View style={styles.aboutPage}>

      <Text style={styles.title}>About</Text>

      <Text style={styles.aboutText}>
        Name: Ghazaleh Azimikorf
      </Text>

      <Text style={styles.aboutText}>
        Student ID: 101564963
      </Text>

      <Text style={styles.aboutText}>
        Course: COMP3074
      </Text>

      <Text style={styles.aboutText}>
        Assignment 2
      </Text>

      <View style={styles.backButton}>
        <Button
          title="Back to Main"
          color="#C90012"
          onPress={() => navigation.navigate('Main')}
        />
      </View>

    </View>
  );
}

// Navigation
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator>
          <Drawer.Screen
            name="Main"
            component={MainScreen}
          />
          <Drawer.Screen
            name="About"
            component={AboutScreen}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7'
  },

  content: {
    padding: 20
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25
  },

  label: {
    fontSize: 16,
    marginBottom: 5
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    backgroundColor: 'white',
    fontSize: 16
  },

  results: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    marginTop: 20
  },

  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15
  },

  resultText: {
    fontSize: 16,
    marginBottom: 10
  },

  aboutButton: {
    marginTop: 20
  },

  aboutPage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F7F7F7'
  },

  aboutText: {
    fontSize: 17,
    marginBottom: 15,
    textAlign: 'center'
  },

  backButton: {
    marginTop: 20,
    width: 200
  }
});
