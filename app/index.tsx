import { View, StyleSheet } from 'react-native'
import React from 'react'
import Header from '../components/Header'
import ImageGrid from '../components/ImageGrid'

const Index = () => {
  return (
    <View style={styles.container}>
      <Header/>
      <ImageGrid/>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
  },
});
export default Index;
