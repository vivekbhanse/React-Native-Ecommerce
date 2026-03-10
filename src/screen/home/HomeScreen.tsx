import { Text, View, StyleSheet, FlatList } from "react-native";
import AppSaveView from "../../components/views/AppSaveView";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import HomeHeader from "../../components/headers/HomeHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppFonts } from "../../constants/AppFonts";
import ProductCards from "../../components/cards/ProductCards";

import { s, vs } from 'react-native-size-matters'
import { useDispatch } from "react-redux";
import { addItemToCart } from "../../store/reducers/cartSlice";
import ExitAppHandler from "../../navigation/ExitAppHandler";
import { getProductsData } from "../../data/dataServices";
import { useEffect, useState } from "react";
const HomeScreen = () => {
     const dispatch = useDispatch()
     const [products,setProducts] = useState([])
    const fetchData = async () => {
        const data = await getProductsData()
        // console.log(data)
        setProducts(data)
    }

    useEffect(()=>{
        fetchData();
    },[])

   
    return (
        <SafeAreaView  >
            {/* <ExitAppHandler enableExitAlert={true} /> */}
            <HomeHeader />
            <View style={{ paddingBottom: s(90) }}>

                <FlatList
                    data={products}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={2}   // 👈 2 Columns
                    // columnWrapperStyle={styles.row}
                    renderItem={({ item }) => (
                        <ProductCards
                            image={item.imageURL}
                            title={item.title}
                            price={item.price.toString()}
                            addToCardPress={() => { dispatch(addItemToCart(item)) }}
                        />
                    )}
                    showsVerticalScrollIndicator={false}
                    columnWrapperStyle={
                        {
                            justifyContent: 'space-between',
                            marginVertical: s(10)

                        }
                    }
                    contentContainerStyle={{
                        paddingHorizontal: s(10)
                    }
                    }
                />
            </View>
        </SafeAreaView >
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingHorizontal: sharedPaddingHorizontal
    },
})

export default HomeScreen;