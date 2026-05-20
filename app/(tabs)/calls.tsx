import { Text, View } from 'react-native';

export default function CallsScreen() {

  return (

    <View
      style={{
        flex: 1,
        backgroundColor: '#0b0b16',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >

      <Text
        style={{
          color: '#fff',
          fontSize: 22,
          fontWeight: '700',
        }}
      >
        Calls Screen
      </Text>

    </View>

  );

}