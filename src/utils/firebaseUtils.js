import { collection, getDocs, doc, setDoc, getDoc, addDoc, serverTimestamp, query, where, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { products as initialProducts } from '../data/products';

// Migrate products to Firestore if empty
export const migrateProducts = async () => {
    try {
        const productsCol = collection(db, 'products');
        const snapshot = await getDocs(productsCol);

        if (snapshot.empty) {
            console.log("Migrating products to Firestore...");
            for (const product of initialProducts) {
                await setDoc(doc(db, 'products', product.id.toString()), product);
            }
            console.log("Migration complete.");
        }
    } catch (error) {
        console.error("Firestore Migration skipped (Database not ready):", error.message);
        throw error; // Let the caller handle it
    }
};

export const fetchProducts = async () => {
    try {
        const productsCol = collection(db, 'products');
        const snapshot = await getDocs(productsCol);
        return snapshot.docs.map(doc => ({ ...doc.data() }));
    } catch (error) {
        console.error("Firestore Fetch failed:", error.message);
        return initialProducts; // Fallback to local data
    }
};

export const fetchProductById = async (id) => {
    try {
        const docRef = doc(db, 'products', id.toString());
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) return docSnap.data();
        return initialProducts.find(p => p.id.toString() === id.toString());
    } catch (error) {
        return initialProducts.find(p => p.id.toString() === id.toString());
    }
};

export const saveOrder = async (userId, orderData) => {
    try {
        const ordersCol = collection(db, 'orders');
        return await addDoc(ordersCol, {
            userId,
            ...orderData,
            status: 'Confirmed',
            createdAt: serverTimestamp()
        });
    } catch (error) {
        console.error("Failed to save order to Firebase:", error.message);
        // Even if DB fails, we'll let the user see the success page
        return { id: 'local_' + Date.now() };
    }
};

export const fetchUserOrders = async (userId) => {
    try {
        const ordersCol = collection(db, 'orders');
        const q = query(ordersCol, where('userId', '==', userId), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Failed to fetch orders:", error.message);
        return [];
    }
};
