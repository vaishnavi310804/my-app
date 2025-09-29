import { View, StyleSheet, Text, Image } from 'react-native';
import React from 'react';

const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <Image
        source={{ uri: "https://i.pravatar.cc/100?img=5" }}
        style={styles.avatar}
      />
      <View style={styles.headerRow}>
        <Text style={styles.headerSideText}>Followers</Text>
        <Text style={styles.headerText}>Saved</Text>
        <Text style={styles.headerSideText}>Following</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    height: 80,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '80%',
    marginTop: 5,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSideText: {
    fontSize: 14,
    color: '#aaa',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});

export default Header;
