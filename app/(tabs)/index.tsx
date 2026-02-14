import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function HomeScreen() {

  const [palindrome,setPalindrome] = useState('')
  const [result,setResult] = useState<boolean | null>(null)

  const isPalindrome = (clean:string) => {
    let leftPointer = 0
    let rightPointer = clean.length - 1

    while (leftPointer < rightPointer){
      if(clean[leftPointer] !== clean[rightPointer]){
        return false
      }
      leftPointer++;
      rightPointer--;
    }
    return true
  }

  const handleCheck = () => {
    const clean = palindrome.toLowerCase().replace(/[^a-z0-9]/g, '');
    const check = isPalindrome(clean)
    setResult(check)
  }

  return (
    <View style={styles.container}>  
      <Text style={styles.title}>Palindrome</Text>

      <TextInput
        style={styles.input}
        placeholder='Insert Palindrome'
        placeholderTextColor={'#fff'}
        value={palindrome}
        onChangeText={setPalindrome}
        onFocus={(e)=>{setResult(null)}}
      />

      <Pressable style={styles.button} onPress={handleCheck}>
        <Text style={styles.buttonText}>Check</Text>
      </Pressable>

      {result !== null && (
        <Text style={styles.text}>
          {result ? "It's palindrome" : "It's not a palindrome"}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
   container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginTop: 20
  },
  title : {
    color : "#ffff",
    fontWeight: 'bold',
    fontSize: 20
  },
  text: {
    color: '#ffff'
  },
  buttonText:{
    color:"#ffff"
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    color: '#ffff',
    padding: 10,
    marginVertical: 20,
    borderRadius: 5,
  },
  button: {
    backgroundColor: 'blue',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
});
