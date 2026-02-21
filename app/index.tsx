import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Button, FlatList, Image, KeyboardAvoidingView, Modal, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import SearchBar from '../components/SearchBar';

export default function Home() {
  const [show, setShow] = useState(false)
  const [text, setText] = useState('')

  const items = [
    { id: '1', name: 'Burger' },
    { id: '2', name: 'Pizza' },
    { id: '3', name: 'Coke' },
  ]

  return (
    <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView style={{backgroundColor: '#fff'}}>
        <View style={{padding: 20}}>
          
          <Text style={{fontSize: 28, fontWeight: 'bold', marginBottom: 10}}>Home Screen</Text>
          
          <Image source={{uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836'}} style={{width: '100%', height: 180, borderRadius: 8, marginBottom: 15}} />
          
          <SearchBar />

          <FlatList
            data={items}
            keyExtractor={i => i.id}
            renderItem={({item}) => (
              <View style={{backgroundColor: '#ddd', padding: 12, marginBottom: 8, borderRadius: 5}}>
                <Text>{item.name}</Text>
              </View>
            )}
            scrollEnabled={false}
          />

          <TextInput
            style={{borderWidth: 1, borderColor: '#aaa', borderRadius: 5, padding: 10, marginTop: 15}}
            placeholder="type"
            value={text}
            onChangeText={setText}
          />

          <View style={{marginTop: 20}}>
            <Button title="Show Modal" onPress={() => setShow(true)} />
            
            <TouchableOpacity onPress={() => router.push('/orders')} style={{backgroundColor: 'blue', padding: 12, borderRadius: 5, marginTop: 10, alignItems: 'center'}}>
              <Text style={{color: 'white'}}>Orders</Text>
            </TouchableOpacity>
          </View>

          <Modal visible={show} transparent>
            <View style={{flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center'}}>
              <View style={{backgroundColor: 'white', padding: 25, borderRadius: 10, width: '80%', alignItems: 'center'}}>
                <Text style={{fontSize: 20, fontWeight: 'bold', marginBottom: 15}}>This is a modal</Text>
                <Button title="Close" onPress={() => {
                  setShow(false)
                  Alert.alert('Closed')
                }} />
              </View>
            </View>
          </Modal>
          
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}