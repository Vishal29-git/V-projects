import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

  const firebaseConfig= {
    apiKey: "AIzaSyD8BM66FtXTq4JAyPOFSkTbe6ehoQkMkE0",
    authDomain: "my-login-app-518df.firebaseapp.com",
    projectId: "my-login-app-518df",
    storageBucket: "my-login-app-518df.firebasestorage.app",
    messagingSenderId: "1094877337336",
    appId: "1:1094877337336:web:a3af2a92c2454c05ea4d0d"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  const loginSubmit = document.getElementById("loginSubmit");
  loginSubmit.addEventListener("click", (e) => {
  e.preventDefault();

  const email = document.getElementById("Login-email").value;
  const password = document.getElementById("Login-password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      alert("Login successful!");
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage,errorCode);
    });
});