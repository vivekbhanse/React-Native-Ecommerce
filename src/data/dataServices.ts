import { collection, getDoc, getDocs } from "firebase/firestore"
import { db } from "../config/firebase"


// export const getProductsData = async () =>{
//     try{
//         const querySnapshot= await getDocs(collection(db,"products"))
//         const list = []

//         querySnapshot.forEach((doc)=>{
//             list.push(doc.data())
//         })
//         return list;
//     }
//     catch(error)
//     {
//         console.log(error)
//     }
// }

export const getProductsData = async () => {
  try {
    console.log("Fetching products...");

    const querySnapshot = await getDocs(collection(db, "products"));
    const list: any[] = [];

    querySnapshot.forEach((doc) => {
      list.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    console.log("Products fetched:", list);

    return list;
  } catch (error) {
    console.log("Firestore error:", error);
    return [];
  }
};