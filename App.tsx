import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AppText from './src/components/texts/AppText';
import AppSaveView from './src/components/views/AppSaveView';
import FlashMessage, { showMessage } from 'react-native-flash-message';
import AppButton from './src/components/buttons/AppButton';
import AppTextInput from './src/components/inputs/AppTextInput';
import { useState } from 'react';
import SingInScreen from './src/screen/auth/SignInScreen';
import SingUpScreen from './src/screen/auth/SignUpScreen';
import AuthStack from './src/navigation/AuthNavigation';
import { NavigationContainer } from '@react-navigation/native';
import MainAppStack from './src/navigation/MainAppStack';

export default function App() {
  const [email, setEmail] = useState<string>("");

  return (
    // <>
    //   <FlashMessage position={"top"} />
    //   <AppSaveView style={styles.container}>
    <NavigationContainer>
      <MainAppStack />
    </NavigationContainer>
      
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
