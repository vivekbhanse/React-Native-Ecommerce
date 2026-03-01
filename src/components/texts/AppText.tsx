import { FC } from 'react';
import { Text, StyleSheet, TextStyle, TextProps } from 'react-native'
import {s} from 'react-native-size-matters'
import { AppColors } from '../../styles/colors';


interface AppTextProps extends TextProps{
    children : React.ReactNode;
    style?:TextStyle | TextStyle[];
    varient?:"bold"| "medium"
}

const AppText:FC<AppTextProps> = ({ children, style, varient = "medium", ...rest }) => {
    return (
        <Text
            {...rest}
            style={[styles[varient],style]}>{children}</Text>
    )
}
export default AppText

const styles = StyleSheet.create({
    bold: {
        fontSize: s(18),
        color: AppColors.black
    },
    medium: {
        fontSize: s(16),
        color: AppColors.black
    }
})