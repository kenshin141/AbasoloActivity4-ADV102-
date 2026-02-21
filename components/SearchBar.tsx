import { TextInput, View } from 'react-native';

export default function SearchBar() {
  return (
    <View style={{padding: 10, backgroundColor: 'white'}}>
      <TextInput
        style={{borderWidth: 1, borderColor: 'gray', borderRadius: 20, padding: 10, backgroundColor: '#f5f5f5'}}
        placeholder="search here"
      />
    </View>
  );
}

