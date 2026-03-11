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
import ProgressDialog from "../../components/headers/ProgressDialog";
import FlashMessage, { showMessage } from "react-native-flash-message";

const HomeScreen = () => {
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState([])
    const fetchData = async () => {
        setLoading(true);

        try {
            const data = await getProductsData();

            console.log("Products:", data);

            setProducts(data);

        } catch (error) {
            console.log("Fetch Products Error:", error);

            showMessage({
                message: "Failed to load products",
                type: "danger",
                icon: "danger",
            });

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);


    return (
        <SafeAreaView  >
            {/* <ExitAppHandler enableExitAlert={true} /> */}
            <HomeHeader />
            <FlashMessage position="top" />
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
                <ProgressDialog visible={loading} message="Logging in..." />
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