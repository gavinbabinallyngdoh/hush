import React from 'react';

import { router } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import {
    FlatList,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const chats = [
  {
    id: '1',
    name: 'Alex',
    message: 'Building Hush 😎',
    time: '10:24 PM',
    unread: 2,
    avatar: 'A',
    online: true,
  },

  {
    id: '2',
    name: 'Sarah',
    message: 'See you tomorrow!',
    time: '9:12 PM',
    unread: 0,
    avatar: 'S',
    online: false,
  },

  {
    id: '3',
    name: 'Mike',
    message: 'Sent the files.',
    time: 'Yesterday',
    unread: 1,
    avatar: 'M',
    online: true,
  },

  {
    id: '4',
    name: 'Design Team',
    message: 'New UI updates uploaded.',
    time: 'Yesterday',
    unread: 0,
    avatar: 'D',
    online: false,
  },
];

export default function ChatListScreen() {

  return (

    <View style={styles.container}>

      <StatusBar barStyle="light-content" />

      {/* HEADER */}

      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          hush
        </Text>

        <View style={styles.headerIcons}>

          <TouchableOpacity>

            <Ionicons
              name="search-outline"
              size={24}
              color="#fff"
            />

          </TouchableOpacity>

          <TouchableOpacity>

            <Ionicons
              name="ellipsis-vertical"
              size={22}
              color="#fff"
            />

          </TouchableOpacity>

        </View>

      </View>

      {/* CHAT LIST */}

      <FlatList
        data={chats}

        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (

          <TouchableOpacity
            style={styles.chatItem}

            onPress={() =>
              router.push('/chat')
            }
          >

            {/* Avatar */}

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

            {/* Chat Info */}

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

        )}
      />

      {/* FLOATING BUTTON */}

      <TouchableOpacity style={styles.fab}>

        <Ionicons
          name="create-outline"
          size={26}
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
  },

  /* HEADER */

  header: {
    height: 80,
    paddingTop: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#11111d',
    borderBottomWidth: 1,
    borderBottomColor: '#1c1c2b',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
  },

  headerIcons: {
    flexDirection: 'row',
    gap: 20,
  },

  /* CHAT ITEM */

  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 18,
    paddingVertical: 16,

    borderBottomWidth: 1,
    borderBottomColor: '#151522',
  },

  avatarContainer: {
    position: 'relative',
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
    fontSize: 22,
    fontWeight: '700',
  },

  onlineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,

    backgroundColor: '#3ddc84',

    position: 'absolute',
    bottom: 2,
    right: 2,

    borderWidth: 2,
    borderColor: '#0b0b16',
  },

  chatInfo: {
    flex: 1,
    marginLeft: 14,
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
    color: '#8e8e93',
    fontSize: 12,
  },

  message: {
    color: '#9e9ea7',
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

  /* FAB */

  fab: {
    width: 62,
    height: 62,
    borderRadius: 31,

    backgroundColor: '#6c63ff',

    justifyContent: 'center',
    alignItems: 'center',

    position: 'absolute',
    bottom: 30,
    right: 24,

    elevation: 5,
  },

});