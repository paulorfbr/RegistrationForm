/**
 * Hello world Native App
 *
 * @format
 */
import React, {useState} from 'react';
import {View, Text, Switch, TouchableOpacity, TextInput, StyleSheet} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const App = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const toggleSwitch = () => setIsVisible(previousState => !previousState);

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View style={styles.container}>
           <View style={{flex: 1,flexDirection: 'column'}}>
            <View style={{flex: 1, backgroundColor: 'skyblue'}} >
              <Text style={styles.headerTitle}>Registration</Text>  
            </View>
            <View style={{flex: 2}}>
              <View style={styles.rowContainer}>
                <Text style={styles.inputText}>Name</Text>
                <TextInput value={name} autoFocus={true} 
                  placeholder="Enter Name" 
                  style={styles.input}
                  onChangeText={text => setName(text)}
                />
              </View>  
              <View style={styles.rowContainer}>
                <Text style={styles.inputText}>Age</Text>
                <TextInput value={age} 
                  keyboardType='numeric' 
                  placeholder="Enter Age" 
                  style={styles.input}
                  onChangeText={age => setAge(age)}
                />
              </View>  
              <Switch onValueChange={toggleSwitch} value={isVisible} />
            </View>  
            <View style={styles.submitContainer}>
              <TouchableOpacity onPress={() => console.log('Submitted form!')}>
                <Text style={styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },  
  scrollView: {
    marginHorizontal: 20
  }, 
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  inputText: {
    fontSize: 18,
    color: 'blue',
    fontWeight: 'bold'
  },
  buttonText: {
    fontSize: 24,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 5,
    flex: 1
  },
  submitContainer: {
    flex: 1,
    backgroundColor: 'steelblue',
    justifyContent: 'center',
    alignItems: 'center'
  },
  rowContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  }
});

export default App;
