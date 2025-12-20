import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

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

  const register = document.getElementById("registerSubmit");
  register.addEventListener("click", (e) => {
  e.preventDefault();

  const email = document.getElementById("Reg-email").value;
  const password = document.getElementById("Reg-password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      alert("Registration successful!");
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage,errorCode);
    });
});