import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import UserList from './UserLists';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

const ChatScreen = () => {
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [messages, setMessages] = useState<{ text: string; sender: string }[]>([]);

  const handleSend = (text: string) => {
    if (text.trim() === '') return;
    setMessages((prev) => [...prev, { text, sender: 'You' }]);
  };

  if (!selectedUser) {
    return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <UserList onSelectUser={setSelectedUser} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setSelectedUser(null)}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.username}>{selectedUser.name || selectedUser.username}</Text>
      </View>

      <MessageList messages={messages} />
      <MessageInput onSend={handleSend} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    padding: 15,
    elevation: 3,
  },
  back: {
    fontSize: 22,
    color: '#fff',
    marginRight: 10,
  },
  username: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
});

export default ChatScreen;
