import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot';
};

interface Props {
  messages: Message[];
}

const MessageList: React.FC<Props> = ({ messages }) => {
  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View
          style={[
            styles.messageContainer,
            item.sender === 'user' ? styles.userMsg : styles.botMsg,
          ]}
        >
          <Text style={styles.msgText}>{item.text}</Text>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  messageContainer: {
    marginVertical: 6,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 10,
    maxWidth: '75%',
  },
  userMsg: {
    alignSelf: 'flex-end',
    backgroundColor: '#0078fe',
  },
  botMsg: {
    alignSelf: 'flex-start',
    backgroundColor: '#2596be',
  },
  msgText: {
    color: '#fff',
  },
});

export default MessageList;
