import { useState } from 'react';
import { Button, Image, View, StyleSheet, FlatList, Text } from 'react-native';
import * as ExpoImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [images, setImages] = useState([]);

  const pickImage = async () => {
    try {
      await ExpoImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        allowsEditing: false,
        quality: 1,
        videoMaxDuration: 60,
        videoQuality: ExpoImagePicker.UIImagePickerControllerQualityType.Medium,
        allowsMultipleSelection: true,
        orderedSelection: true,
      });
    } catch (error) {
      console.log('I have caught an error successfully', error);
    }

    if (!result.canceled) {
      setImages(result.assets);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Pick images" onPress={pickImage} />

      {images.length > 0 && (
        <FlatList
          data={images}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.imageContainer}>
              <Image source={{ uri: item.uri }} style={styles.image} />
              <Text style={styles.text}>
                {item.fileName || 'No filename'}
              </Text>
            </View>
          )}
        />
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
  },
  imageContainer: {
    margin: 10,
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
  },
  text: {
    marginTop: 5,
    fontSize: 12,
  },
});
