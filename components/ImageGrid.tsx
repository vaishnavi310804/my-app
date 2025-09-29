import { FlatList, Image, View, Text, StyleSheet, ListRenderItem } from 'react-native';
import React from 'react';

interface ImageItem {
  id: string;
  uri: string;
}

const images = [
  { id: "1", uri: "https://picsum.photos/300/400?random=1" },
  { id: "2", uri: "https://picsum.photos/300/400?random=2" },
  { id: "3", uri: "https://picsum.photos/300/400?random=3" },
  { id: "4", uri: "https://picsum.photos/300/400?random=4" },
  { id: "5", uri: "https://picsum.photos/300/400?random=5" },
  { id: "6", uri: "https://picsum.photos/300/400?random=6" },
  { id: "7", uri: "https://picsum.photos/300/400?random=7" },
  { id: "8", uri: "https://picsum.photos/300/400?random=8" },
  { id: "9", uri: "https://picsum.photos/300/400?random=9" },
  { id: "10", uri: "https://picsum.photos/300/400?random=10" },
  { id: "11", uri: "https://picsum.photos/300/400?random=11" },
  { id: "12", uri: "https://picsum.photos/300/400?random=12" },
];


const renderItem: ListRenderItem<ImageItem> = ({ item }) => (
  <Image source={{ uri: item.uri }} style={styles.image} />
);

const ImageGrid = () => {
  return (
    <FlatList
      data={images}
      keyExtractor={(item) => item.id}
      numColumns={2}
      renderItem={renderItem}
      contentContainerStyle={styles.grid}
    />
  );
};

const styles = StyleSheet.create({
  grid: {
    padding: 10,
  },
  image: {
    width: "48%",
    height: 200,
    borderRadius: 12,
    margin: "1%",
  },
});

export default ImageGrid;
