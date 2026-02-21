import { Text, View } from 'react-native';

export default function Orders() {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0'}}>
      <Text style={{fontSize: 25, fontWeight: 'bold', marginBottom: 10}}>Orders Screen</Text>
      <Text style={{color: 'gray'}}>wala pang orders eh</Text>
      <Text style={{marginTop: 20, fontSize: 12}}>try mo mag order sa home</Text>
    </View>
  );
}
