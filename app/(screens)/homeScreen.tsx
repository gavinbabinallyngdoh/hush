import React from 'react';

import { Ionicons } from '@expo/vector-icons';

import { router } from 'expo-router';
import {
    FlatList,
    Image,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const chats = [
  {
    id: '1',
    name: 'John Doe',
    message: 'Hey, how are you?',
    time: '2:30 PM',
    unread: 2,
    image:
      'https://i.pravatar.cc/150?img=1',
  },

  {
    id: '2',
    name: 'Sarah',
    message: 'Let’s meet tomorrow.',
    time: '1:10 PM',
    unread: 0,
    image:
      'https://i.pravatar.cc/150?img=5',
  },

  {
    id: '3',
    name: 'Office Team',
    message: 'Meeting starts in 10 mins.',
    time: '11:45 AM',
    unread: 5,
    image:
      'https://i.pravatar.cc/150?img=8',
  },

  {
    id: '4',
    name: 'Alex',
    message: 'Sent you the files.',
    time: 'Yesterday',
    unread: 0,
    image:
      'https://i.pravatar.cc/150?img=12',
  },
];

export default function HomeScreen() {

  const renderChatItem = ({ item }: any) => (

    <TouchableOpacity
        style={styles.chatItem}
        onPress={() =>
            router.push('/chat')
        }
    >

      <Image
        source={{ uri: item.image }}
        style={styles.avatar}
      />

      <View style={styles.chatContent}>

        <View style={styles.topRow}>

          <Text style={styles.name}>
            {item.name}
          </Text>

          <Text style={styles.time}>
            {item.time}
          </Text>

        </View>

        <View style={styles.bottomRow}>

          <Text
            style={styles.message}
            numberOfLines={1}
          >
            {item.message}
          </Text>

          {item.unread > 0 && (

            <View style={styles.unreadBadge}>

              <Text style={styles.unreadText}>
                {item.unread}
              </Text>

            </View>

          )}

        </View>

      </View>

    </TouchableOpacity>

  );

  return (

    <View style={styles.container}>

      <StatusBar
        barStyle="light-content"
      />

      {/* Header */}

      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          Hush
        </Text>

        <TouchableOpacity>

          <Ionicons
            name="search"
            size={26}
            color="#fff"
          />

        </TouchableOpacity>

      </View>

      {/* Chat List */}

      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        renderItem={renderChatItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 100,
        }}
      />

      {/* Floating Button */}

      <TouchableOpacity style={styles.fab}>

        <Ionicons
          name="chatbubble"
          size={28}
          color="#000"
        />

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0b0b16',
    paddingTop: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    marginBottom: 25,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '800',
  },

  chatItem: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },

  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
  },

  chatContent: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#1c1c28',
    paddingBottom: 14,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  time: {
    color: '#777',
    fontSize: 13,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },

  message: {
    color: '#8f8f9a',
    fontSize: 15,
    flex: 1,
    marginRight: 10,
  },

  unreadBadge: {
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },

  unreadText: {
    color: '#000',
    fontSize: 12,
    fontWeight: '700',
  },

  fab: {
    position: 'absolute',
    bottom: 30,
    right: 25,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },

});