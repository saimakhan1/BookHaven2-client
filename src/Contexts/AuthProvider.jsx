// import React, { useEffect, useState } from "react";
// import { AuthContext } from "./AuthContext";
// import {
//   createUserWithEmailAndPassword,
//   GoogleAuthProvider,
//   onAuthStateChanged,
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   signOut,
// } from "firebase/auth";
// import { auth } from "../firebase/firebase.init";

// const googleProvider = new GoogleAuthProvider();

// const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const createUser = (email, password) => {
//     setLoading(true);
//     return createUserWithEmailAndPassword(auth, email, password);
//   };

//   const signInUser = (email, password) => {
//     setLoading(true);
//     return signInWithEmailAndPassword(auth, email, password);
//   };

//   const signInWithGoogle = () => {
//     setLoading(true);
//     return signInWithPopup(auth, googleProvider);
//   };

//   const signOutUser = () => {
//     setLoading(true);
//     return signOut(auth);
//   };

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return () => {
//       unsubscribe();
//     };
//   }, []);
//   const authInfo = {
//     createUser,
//     signInUser,
//     signOutUser,
//     signInWithGoogle,
//     user,
//     loading,
//   };
//   return <AuthContext value={authInfo}>{children}</AuthContext>;
// };

// export default AuthProvider;

// import React, { useEffect, useState } from "react";
// import { AuthContext } from "./AuthContext";
// import {
//   createUserWithEmailAndPassword,
//   GoogleAuthProvider,
//   onAuthStateChanged,
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   signOut,
//   updateProfile,
// } from "firebase/auth";
// import { auth } from "../firebase/firebase.init";

// const googleProvider = new GoogleAuthProvider();

// const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Create user and set default displayName + photoURL
//   const createUser = (email, password, name = "User") => {
//     setLoading(true);
//     return createUserWithEmailAndPassword(auth, email, password).then(
//       async (res) => {
//         // Set default displayName and photoURL
//         await updateProfile(res.user, {
//           displayName: name,
//           photoURL: "https://i.ibb.co/7CQVJNm/default-user.png", // default image
//         });

//         // ⚡ Update local React state so image is visible immediately
//         setUser({
//           ...res.user,
//           displayName: name,
//           photoURL: "https://i.ibb.co/7CQVJNm/default-user.png",
//         });

//         return res.user;
//       }
//     );
//   };

//   // Sign in with email/password
//   const signInUser = (email, password) => {
//     setLoading(true);
//     return signInWithEmailAndPassword(auth, email, password);
//   };

//   // Sign in with Google
//   const signInWithGoogle = () => {
//     setLoading(true);
//     return signInWithPopup(auth, googleProvider);
//   };

//   // Sign out
//   const signOutUser = () => {
//     setLoading(true);
//     return signOut(auth);
//   };

//   // Listen for auth state changes
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });

//     return () => unsubscribe();
//   }, []);

//   const authInfo = {
//     createUser,
//     signInUser,
//     signOutUser,
//     signInWithGoogle,
//     user,
//     loading,
//   };

//   return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
// };

// export default AuthProvider;

// import React, { useEffect, useState } from "react";
// import { AuthContext } from "./AuthContext";
// import {
//   createUserWithEmailAndPassword,
//   GoogleAuthProvider,
//   onAuthStateChanged,
//   signInWithEmailAndPassword,
//   signInWithPopup,
//   signOut,
//   updateProfile,
// } from "firebase/auth";
// import { auth } from "../firebase/firebase.init";

// const googleProvider = new GoogleAuthProvider();

// const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // ✅ CREATE USER WITH REAL NAME & IMAGE
//   const createUser = async (email, password, name, photoURL) => {
//     setLoading(true);

//     const result = await createUserWithEmailAndPassword(
//       auth,
//       email,
//       password
//     );

//     await updateProfile(result.user, {
//       displayName: name,
//       photoURL: photoURL || null, // user-provided image
//     });

//     // ⚡ Force-refresh user so Navbar gets updated data
//     setUser({
//       ...result.user,
//       displayName: name,
//       photoURL: photoURL || null,
//     });

//     setLoading(false);
//     return result;
//   };

//   // Email/password login
//   const signInUser = (email, password) => {
//     setLoading(true);
//     return signInWithEmailAndPassword(auth, email, password);
//   };

//   // Google login
//   const signInWithGoogle = () => {
//     setLoading(true);
//     return signInWithPopup(auth, googleProvider);
//   };

//   // Logout
//   const signOutUser = () => {
//     setLoading(true);
//     return signOut(auth);
//   };

//   // 🔥 THIS IS THE SOURCE OF TRUTH
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//     });
//     return () => unsubscribe();
//   }, []);

//   const authInfo = {
//     createUser,
//     signInUser,
//     signOutUser,
//     signInWithGoogle,
//     user,
//     loading,
//   };

//   return (
//     <AuthContext.Provider value={authInfo}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export default AuthProvider;
//************************************ */

import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase.init";

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Register user with name & photo
  const createUser = async (email, password, name, photoURL) => {
    setLoading(true);

    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(result.user, {
      displayName: name,
      photoURL: photoURL || null,
    });

    // 🔥 Force Firebase to refresh user internally
    await result.user.reload();

    setLoading(false);
    return result;
  };

  // Email/password login
  const signInUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Google login
  const signInWithGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  // Logout
  const signOutUser = () => {
    setLoading(true);
    return signOut(auth);
  };

  // 🔥 Single source of truth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        createUser,
        signInUser,
        signOutUser,
        signInWithGoogle,
        user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
