import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  addDoc,
  updateDoc,
  setDoc
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Get skin type information
export const getSkinTypeInfo = async (skinType) => {
  try {
    const docRef = doc(db, 'skinTypes', skinType);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { success: true, data: docSnap.data() };
    }
    return { success: false, error: 'Skin type not found' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get products by skin type and budget level
export const getProducts = async (skinType, budgetLevel) => {
  try {
    const productsRef = collection(db, 'products');
    const q = query(
      productsRef, 
      where('skinTypes', 'array-contains', skinType),
      where('budgetLevel', '==', budgetLevel)
    );
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: products };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get routine by skin type and budget level
export const getRoutine = async (skinType, budgetLevel) => {
  try {
    const routinesRef = collection(db, 'routines');
    const q = query(
      routinesRef,
      where('skinType', '==', skinType),
      where('budgetLevel', '==', budgetLevel)
    );
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const routine = querySnapshot.docs[0].data();
      return { success: true, data: routine };
    }
    return { success: false, error: 'Routine not found' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Save user consultation
export const saveConsultation = async (userId, consultationData) => {
  try {
    const consultationsRef = collection(db, 'consultations');
    const docRef = await addDoc(consultationsRef, {
      userId,
      ...consultationData,
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get user consultations
export const getUserConsultations = async (userId) => {
  try {
    const consultationsRef = collection(db, 'consultations');
    const q = query(consultationsRef, where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    const consultations = [];
    querySnapshot.forEach((doc) => {
      consultations.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: consultations };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Save user routine
export const saveUserRoutine = async (userId, routineData) => {
  try {
    const userRoutinesRef = doc(db, 'userRoutines', userId);
    await setDoc(userRoutinesRef, {
      ...routineData,
      updatedAt: new Date().toISOString()
    }, { merge: true });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get user routine
export const getUserRoutine = async (userId) => {
  try {
    const userRoutineRef = doc(db, 'userRoutines', userId);
    const docSnap = await getDoc(userRoutineRef);
    if (docSnap.exists()) {
      return { success: true, data: docSnap.data() };
    }
    return { success: false, error: 'No routine found' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

