import React from 'react'
import { Button, Image, Text, TextInput, View } from 'react-native'


export default function Weather() {
  
  return (
    <View className=' flex-1 justify-center items-center'>
      <Text className=' text-5xl font-bold absolute top-0'>Weather Screen</Text>
      <Text>Implement weather features here.</Text>
      <Image height={400} width={400} source={{uri:"https://images.pexels.com/photos/34926297/pexels-photo-34926297.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"}}
      />
      <Button title='Get Weather' onPress={() => alert('Fetching weather...')} />
      <TextInput placeholder='Enter location' className=' border p-2 w-3/4 mt-4' />
    </View>
  )
}

