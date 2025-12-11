import React, { useState } from 'react'
import { Button, StyleSheet, Text, TextInput, View } from 'react-native'

const settings = () => {
    const [username, setUserName] = useState('');
    const [fetchRepoName, setFetchRepoName] = useState('');

    const fetchRepo = () => {
        console.log(username);
        fetch(`https://api.github.com/users/${username}/repos`)
        .then(response => response.json())
        .then(data => setFetchRepoName(data[Math.floor(Math.random() * data.length)].name))
        .catch(error => console.error(error))
    }
  return (
    <View style={styles.container}>
      <Text>settings</Text>
      <TextInput
      style={styles.input}
      value={username}
      onChangeText={setUserName}
      placeholder='Enter your github username'
      />
      <Button title='Fetch Repo' onPress={fetchRepo}></Button>
      <Text 
      style={styles.repoName}
      >Random repo: {fetchRepoName}</Text>
    </View>
  )
}

export default settings

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    input: {
        width: '80%',
        height: 40,
        borderWidth: 1,
        borderColor: 'gray',
        marginTop: 5,
        marginBottom:6,
        paddingLeft: 4,
        borderRadius: 10,
        backgroundColor: 'white',
    },
    repoName: {
        fontSize: 16,
        color: "black",
        marginTop: 5,
    }
})