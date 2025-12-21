import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendEmailVerification,
  sendPasswordResetEmail,
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD8BM66FtXTq4JAyPOFSkTbe6ehoQkMkE0",
  authDomain: "my-login-app-518df.firebaseapp.com",
  projectId: "my-login-app-518df",
  storageBucket: "my-login-app-518df.firebasestorage.app",
  messagingSenderId: "1094877337336",
  appId: "1:1094877337336:web:a3af2a92c2454c05ea4d0d",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const googleLogin = document.getElementById("googleLogin");
const forgotPassword = document.getElementById("forgotPassword");

// Registration and Authentication
const register = document.getElementById("registerSubmit");
register.addEventListener("click", (e) => {
  e.preventDefault();

  const email = document.getElementById("Reg-email").value;
  const password = document.getElementById("Reg-password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      sendEmailVerification(user).then(() => {
        alert("Verification email sent!");
      });
      alert("Registration successful!. Please check your inbox.");
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage, errorCode);
    });
});

// Login and Authentication
const loginSubmit = document.getElementById("loginSubmit");
loginSubmit.addEventListener("click", (e) => {
  e.preventDefault();

  const email = document.getElementById("Login-email").value;
  const password = document.getElementById("Login-password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      alert("Login successful"); 

      if (user.emailVerified) {
        alert("Login successful!");
        // redirect to dashboard if needed
      } else {
        alert("Please verify your email before logging in.");
      }
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage, errorCode);
    });
});

//SIgn in with Google

googleLogin.addEventListener("click", (e) => {
  e.preventDefault();

  signInWithPopup(auth, provider)
    .then((result) => {
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential.accessToken;
      const user = result.user;
      alert("Google Login successful");
    })
    .catch((error) => {
      if(error.code === 'auth/popup-closed-by-user'){
        alert("User closed the Google popup");
      }
      else if(error.code === 'auth/cancelled-popup-request'){
        alert("Cancelled popup request");
      }
      else{
      const errorCode = error.code;
      const errorMessage = error.message;
      const email = error.customData.email;
      const credential = GoogleAuthProvider.credentialFromError(error);
      alert(errorMessage, errorCode);}
      // ...
    });
});

// Forgot Password
forgotPassword.addEventListener("click", (e) => {
  e.preventDefault();
  const email = document.getElementById("Login-email").value;

  if (!email) {
    alert("Please enter your email first.");
    return;
  }

  sendPasswordResetEmail(auth, email)
    .then(() => {
      alert("Password reset email sent. Please check your inbox.");
    })
    .catch((error) => {
      alert(error.message);
    });
});
