import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ChatScreen from './components/ChatScreen';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }} edges={['top', 'right', 'left']}>
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
        <ChatScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
