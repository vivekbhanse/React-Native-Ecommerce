import React, { FC, ReactNode } from 'react';
import { Text, StyleSheet, TextStyle, TextProps, SafeAreaView, Platform, StatusBar, View, ViewStyle } from 'react-native'
import { s } from 'react-native-size-matters'
import { AppColors } from '../../styles/colors';
import { SafeAreaProvider } from "react-native-safe-area-context";


interface AppSaveViewProps{
    children : ReactNode
    style? : ViewStyle
}


const AppSaveView:FC<AppSaveViewProps> = ({ children,style }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={[styles.container,style]}>{children}</View>
        </SafeAreaView>
    )
}
export default AppSaveView

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: AppColors.white,
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0
    },
    container:{
        flex:1
    }
})