import { View, Text, Pressable, Platform, Alert, NativeModules } from 'react-native';
import React, { useState } from 'react';
import { Flashlight, FlashlightOff } from 'lucide-react-native';

// Import your native module
const { FlashlightModule } = NativeModules;

const App = () => {
  const [isTorchOn, setTorchOn] = useState(false);

  const toggleTorch = async () => {
  

    if (Platform.OS === 'android') {
      try {
       
        const result = await FlashlightModule.toggleFlash(!isTorchOn);
        console.log('[LOG] Native module response:', result);
        setTorchOn(!isTorchOn);
       
      } catch (err) {
        console.error('[ERROR] Failed to toggle torch:', err);
        Alert.alert('Error', 'Cannot toggle torch on this device.');
      }
    } else {
     
      Alert.alert('iOS Unsupported', 'Torch control is only implemented for Android.');
    }
  };

  return (
    <View style={{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor:  '#1E1E1E'
    }}>
      <Pressable onPress={toggleTorch}>
        {isTorchOn ? (
          <Flashlight color="#fff" size={60} strokeWidth={2.5} />
        ) : (
          <FlashlightOff color="#fff" size={60} strokeWidth={2.5} />
        )}
      </Pressable>

      <Text style={{
        color: '#fff',
        fontSize: 24,
        marginTop: 20,
        fontWeight: 'bold',
      }}>
        {isTorchOn ? 'ON' : 'OFF'}
      </Text>
    </View>
  );
};

export default App;

