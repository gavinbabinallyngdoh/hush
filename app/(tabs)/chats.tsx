import React from 'react';

import { router } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import {
    FlatList,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const chats = [
  {
    id: '1',
    name: 'Alex',
    message: 'Building Hush 😎',
    time: '10:23 PM',
    unread: 2,
    online: true,
    avatar: 'A',
  },

  {
    id: '2',
    name: 'Sarah',
    message: 'Did you finish the UI?',
    time: '9:11 PM',
    unread: 0,
    online: false,
    avatar: 'S',
  },

  {
    id: '3',
    name: 'John',
    message: 'Let’s deploy tomorrow',
    time: 'Yesterday',
    unread: 5,
    online: true,
    avatar: 'J',
  },

  {
    id: '4',
    name: 'Emma',
    message: 'Voice call missed',
    time: 'Monday',
    unread: 0,
    online: false,
    avatar: 'E',
  },
];

export default function ChatsScreen() {

  return (

    <View style={styles.container}>

      <StatusBar barStyle="light-content" />

      {/* HEADER */}

      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          Hush
        </Text>

        <TouchableOpacity>

          <Ionicons
            name="create-outline"
            size={28}
            color="#fff"
          />

        </TouchableOpacity>

      </View>

      {/* SEARCH */}

      <View style={styles.searchContainer}>

        <Ionicons
          name="search"
          size={20}
          color="#777"
        />

        <TextInput
          placeholder="Search"
          placeholderTextColor="#777"
          style={styles.searchInput}
        />

      </View>

      {/* CHAT LIST */}

      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}

        renderItem={({ item }) => (

          <TouchableOpacity
            style={styles.chatItem}

            onPress={() =>
              router.push(`/chat/${item.id}` as any)
            }
          >

            {/* AVATAR */}

            <View style={styles.avatarContainer}>

              <View style={styles.avatar}>

                <Text style={styles.avatarText}>
                  {item.avatar}
                </Text>

              </View>

              {item.online && (
                <View style={styles.onlineDot} />
              )}

            </View>

            {/* CHAT INFO */}

            <View style={styles.chatInfo}>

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
                  numberOfLines={1}
                  style={styles.message}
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

        )}
      />

      {/* FLOATING BUTTON */}

      <TouchableOpacity style={styles.fab}>

        <Ionicons
          name="chatbubble"
          size={24}
          color="#fff"
        />

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0b0b16',
    paddingTop: 55,
  },

  header: {
    paddingHorizontal: 20,
    marginBottom: 20,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
  },

  searchContainer: {
    height: 50,
    backgroundColor: '#11111d',

    marginHorizontal: 18,
    marginBottom: 18,

    borderRadius: 14,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 16,
  },

  searchInput: {
    flex: 1,
    color: '#fff',
    marginLeft: 10,
    fontSize: 15,
  },

  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 18,
    paddingVertical: 14,
  },

  avatarContainer: {
    position: 'relative',
    marginRight: 14,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,

    backgroundColor: '#6c63ff',

    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },

  onlineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,

    backgroundColor: '#4cd964',

    position: 'absolute',
    bottom: 2,
    right: 2,

    borderWidth: 2,
    borderColor: '#0b0b16',
  },

  chatInfo: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#1c1c2b',
    paddingBottom: 12,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    marginTop: 6,
  },

  name: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },

  time: {
    color: '#888',
    fontSize: 12,
  },

  message: {
    color: '#888',
    fontSize: 14,
    flex: 1,
    marginRight: 10,
  },

  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,

    backgroundColor: '#6c63ff',

    justifyContent: 'center',
    alignItems: 'center',

    paddingHorizontal: 6,
  },

  unreadText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },

  fab: {
    width: 62,
    height: 62,
    borderRadius: 31,

    backgroundColor: '#6c63ff',

    position: 'absolute',
    bottom: 30,
    right: 24,

    justifyContent: 'center',
    alignItems: 'center',

    elevation: 8,
  },

});