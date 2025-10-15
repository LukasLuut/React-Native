import { StatusBar } from 'expo-status-bar';
import {TouchableOpacity, StyleSheet, Image, Text, View, Button } from 'react-native';
import {SafeAreaView, SafeAreaProvider} from "react-native-safe-area-context";


export default function App2() {
  return (
   <SafeAreaProvider> 
    <SafeAreaView style={styles.container}>
      <Text style={styles.text} >iFeed</Text>
      <Image 
        source={require('./assets/stickman.png')} 
        style={{ width: 300, height: 300, marginTop:300 }}
      />
      <Button
        title="Start"
        onPress={()=>alert("Cuzinho")}
        color="#c2a007"        
      />

      <TouchableOpacity
        onPress={()=>alert("Cuzinho")}
               
        style={{ width: 300, height: 300, marginTop:300 }}
      >
      <Text>Touxeble</Text>
      
      </TouchableOpacity>

      <StatusBar style="auto" />
    </SafeAreaView>
  </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000de',
    alignItems: 'center',
    
  },
  text:{
    color:"#c2a007",
    fontSize:80,
    fontStyle:"italic",
    fontWeight:"700",
    fontFamily:"",
    paddingTop:50,
  }
});
