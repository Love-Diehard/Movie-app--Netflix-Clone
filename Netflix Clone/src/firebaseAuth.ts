// firebaseAuth.ts
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase"; // ✅ Only import from firebase.ts

// 🔐 Sign Up function
export async function signup(username: string, email: string, password: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // ✅ Update Firebase Auth profile with display name
    await updateProfile(user, {
      displayName: username,
    });

    // ✅ Save user data in Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      email: user.email,
      displayName: username,
    });

    return userCredential;
  } catch (error) {
    console.error("Signup error:", error);
    throw error;
  }
}

// 🔑 Sign In function
export async function signin(email: string, password: string) {
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error("Signin error:", error);
    throw error;
  }
}

// 🔓 Sign Out function
export async function logOut() {
  await signOut(auth);
}
