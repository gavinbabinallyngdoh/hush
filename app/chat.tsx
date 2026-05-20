import React, { useState } from 'react';

import { router } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const initialMessages = [
  {
    id: '1',
    text: 'Hey bro 👋',
    sender: 'other',
    time: '10:21 PM',
  },

  {
    id: '2',
    text: 'Yo! What’s up?',
    sender: 'me',
    time: '10:22 PM',
    status: 'read',
  },

  {
    id: '3',
    text: 'Building Hush 😎',
    sender: 'other',
    time: '10:23 PM',
  },
];

export default function ChatScreen() {

  const [messages, setMessages] =
    useState(initialMessages);

  const [input, setInput] = useState('');

  const sendMessage = () => {

    if (input.trim() === '') return;

    const newMessage = {
      id: Date.now().toString(),

      text: input,

      sender: 'me',

      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),

      status: 'sent',
    };

    setMessages((prev) => [...prev, newMessage]);

    setInput('');
  };

  return (

    <KeyboardAvoidingView
      style={styles.container}

      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >

      <StatusBar barStyle="light-content" />

      {/* HEADER */}

      <View style={styles.header}>

        <View style={styles.headerLeft}>

          {/* BACK BUTTON */}

          <TouchableOpacity
            
            onPress={() => router.push('/(screens)/chatListScreen')}
            style={styles.backButton}
          >

            <Ionicons
              name="arrow-back"
              size={24}
              color="#fff"
            />

          </TouchableOpacity>

          {/* AVATAR */}

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>

          {/* USER INFO */}

          <View style={styles.userInfo}>

            <Text style={styles.name}>
              Alex
            </Text>

            <Text style={styles.status}>
              online
            </Text>

          </View>

        </View>

        {/* RIGHT ICONS */}

        <View style={styles.headerIcons}>

          <TouchableOpacity>

            <Ionicons
              name="videocam-outline"
              size={24}
              color="#fff"
            />

          </TouchableOpacity>

          <TouchableOpacity>

            <Ionicons
              name="call-outline"
              size={22}
              color="#fff"
            />

          </TouchableOpacity>

        </View>

      </View>

      {/* CHAT LIST */}

      <FlatList
        data={messages}

        keyExtractor={(item) => item.id}

        contentContainerStyle={styles.chatContainer}

        renderItem={({ item }) => (

          <View
            style={[
              styles.messageBubble,

              item.sender === 'me'
                ? styles.myMessage
                : styles.otherMessage,
            ]}
          >

            <Text style={styles.messageText}>
              {item.text}
            </Text>

            <View style={styles.messageFooter}>

              <Text style={styles.timeText}>
                {item.time}
              </Text>

              {item.sender === 'me' && (

                <Ionicons
                  name={
                    item.status === 'read'
                      ? 'checkmark-done'
                      : 'checkmark'
                  }
                  size={16}
                  color={
                    item.status === 'read'
                      ? '#4fc3f7'
                      : '#999'
                  }
                  style={styles.statusIcon}
                />

              )}

            </View>

          </View>

        )}
      />

      {/* INPUT AREA */}

      <View style={styles.inputContainer}>

        {/* EMOJI */}

        <TouchableOpacity>

          <Ionicons
            name="happy-outline"
            size={26}
            color="#aaa"
          />

        </TouchableOpacity>

        {/* TEXT INPUT */}

        <TextInput
          value={input}

          onChangeText={setInput}

          placeholder="Message"

          placeholderTextColor="#777"

          style={styles.input}
        />

        {/* CAMERA */}

        <TouchableOpacity>

          <Ionicons
            name="camera-outline"
            size={26}
            color="#aaa"
          />

        </TouchableOpacity>

        {/* MIC */}

        <TouchableOpacity style={styles.micButton}>

          <Ionicons
            name="mic"
            size={22}
            color="#fff"
          />

        </TouchableOpacity>

        {/* SEND */}

        <TouchableOpacity
          style={styles.sendButton}
          onPress={sendMessage}
        >

          <Ionicons
            name="send"
            size={20}
            color="#fff"
          />

        </TouchableOpacity>

      </View>

    </KeyboardAvoidingView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0b0b16',
  },

  /* HEADER */

  header: {
  height: 100,
  backgroundColor: '#11111d',
  paddingHorizontal: 18,
  paddingTop: 2,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderBottomWidth: 1,
  borderBottomColor: '#1c1c2b',
},

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    marginRight: 14,
  },

  userInfo: {
    justifyContent: 'center',
    paddingTop: 2,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6c63ff',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: 12,
  },

  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  status: {
    color: '#6dd56d',
    fontSize: 13,
    marginTop: 2,
  },

  headerIcons: {
    flexDirection: 'row',
    gap: 20,
    paddingTop: 10,
  },

  /* CHAT */

  chatContainer: {
    padding: 18,
    paddingBottom: 120,
  },

  messageBubble: {
    maxWidth: '78%',
    padding: 14,
    borderRadius: 18,
    marginBottom: 14,
  },

  myMessage: {
    backgroundColor: '#6c63ff',
    alignSelf: 'flex-end',

    borderBottomRightRadius: 4,
  },

  otherMessage: {
    backgroundColor: '#1b1b2b',
    alignSelf: 'flex-start',

    borderBottomLeftRadius: 4,
  },

  messageText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
  },

  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 6,
  },

  timeText: {
    color: '#d0d0d0',
    fontSize: 11,
  },

  statusIcon: {
    marginLeft: 4,
  },

  /* INPUT */

  inputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#11111d',

    paddingHorizontal: 14,
    paddingVertical: 12,

    borderTopWidth: 1,
    borderTopColor: '#1c1c2b',
  },

  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,

    backgroundColor: '#1b1b2b',

    marginHorizontal: 12,

    paddingHorizontal: 16,
    paddingVertical: 12,

    borderRadius: 25,
  },

  micButton: {
    width: 42,
    height: 42,
    borderRadius: 21,

    backgroundColor: '#6c63ff',

    justifyContent: 'center',
    alignItems: 'center',

    marginLeft: 10,
  },

  sendButton: {
    width: 42,
    height: 42,
    borderRadius: 21,

    backgroundColor: '#00bfa5',

    justifyContent: 'center',
    alignItems: 'center',

    marginLeft: 10,
  },

});