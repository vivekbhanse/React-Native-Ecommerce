import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AppText from './src/components/texts/AppText';
import AppSaveView from './src/components/views/AppSaveView';
import FlashMessage, { showMessage } from 'react-native-flash-message';
import AppButton from './src/components/buttons/AppButton';

export default function App() {
  return (
    <>
      <FlashMessage position={"top"} />
      <AppSaveView style={styles.container}>

        <AppText varient='medium' >Vivek Bhanse</AppText>
        <AppText
          onPress={() =>
            showMessage({ message: "Hellowaaaa", color: 'yellow', type: 'danger' })
          }
          varient='bold' >Vivek Bhanse</AppText>

        <AppButton onPress={() =>
          showMessage({ message: "Hellowaaaa", color: 'yellow', type: 'danger' })
        } title={"show message"}></AppButton>
        <StatusBar style="auto" />
      </AppSaveView>
    </>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
