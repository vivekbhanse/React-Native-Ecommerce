import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import AppText from './src/components/texts/AppText';
import AppSaveView from './src/components/views/AppSaveView';
import FlashMessage, { showMessage } from 'react-native-flash-message';
import AppButton from './src/components/buttons/AppButton';
import AppTextInput from './src/components/inputs/AppTextInput';
import { useEffect, useState } from 'react';
import SingInScreen from './src/screen/auth/SignInScreen';
import SingUpScreen from './src/screen/auth/SignUpScreen';
import AuthStack from './src/navigation/AuthNavigation';
import { NavigationContainer } from '@react-navigation/native';
import MainAppStack from './src/navigation/MainAppStack';
import * as Font from "expo-font";
import { Provider } from 'react-redux';
import { store } from './src/store/store';

export default function App() {
  const [email, setEmail] = useState<string>("");
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const loadFonts = async () => {
    await Font.loadAsync({
      "Nunito-Bold": require("./src/assets/fonts/Nunito-Bold.ttf"),
      "Nunito-Medium": require("./src/assets/fonts/Nunito-Medium.ttf"),
    });
    setFontsLoaded(true);
  };
  useEffect(() => {
    loadFonts();
  }, []);


  if (!fontsLoaded) {
    return <ActivityIndicator size={"large"}></ActivityIndicator>
  }
  return (
    // <>
    //   <FlashMessage position={"top"} />
    //   <AppSaveView style={styles.container}>
    <Provider store={store}>
      <NavigationContainer>
        <MainAppStack />
      </NavigationContainer>
    </Provider>
    // </AppSaveView>
    // </>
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
