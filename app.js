import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";

// 🔥 YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "AIzaSyCU-891W3Yj3RTmDlx7ZNAtJRpzsgGCN9A",
  authDomain: "road-monitering-baf95.firebaseapp.com",
  projectId: "road-monitering-baf95",
  storageBucket: "road-monitering-baf95.firebasestorage.app",
  messagingSenderId: "999183090955",
  appId: "1:999183090955:web:6698c0ae73ef0e471e0e0e",
  measurementId: "G-SV7JGBHRYK"
};

// INIT
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// SIGNUP
window.signup = async () => {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  try {
    await createUserWithEmailAndPassword(auth, email, pass);
    alert("Signup successful");
  } catch (e) {
    alert(e.message);
  }
};

// LOGIN
window.login = async () => {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, pass);
    alert("Login successful");
  } catch (e) {
    alert(e.message);
  }
};

// RESET PASSWORD
window.resetPassword = async () => {
  let email = document.getElementById("email").value;

  try {
    await sendPasswordResetEmail(auth, email);
    alert("Reset email sent");
  } catch (e) {
    alert(e.message);
  }
};

// ADD REPORT
window.addReport = async () => {
  let location = document.getElementById("location").value;
  let type = document.getElementById("type").value;

  try {
    await addDoc(collection(db, "reports"), {
      location,
      type,
      time: new Date()
    });

    alert("Report Added");
  } catch (e) {
    alert(e.message);
  }
};

// SENSOR DATA
window.sensorData = async () => {
  try {
    await addDoc(collection(db, "reports"), {
      location: "Auto",
      type: "Pothole",
      time: new Date()
    });

    alert("Sensor Data Sent");
  } catch (e) {
    alert(e.message);
  }
};

// LIVE DATA
const list = document.getElementById("list");
const count = document.getElementById("count");

onSnapshot(collection(db, "reports"), (snapshot) => {
  list.innerHTML = "";
  count.innerText = snapshot.size;

  snapshot.docs.reverse().forEach(doc => {
    let d = doc.data();
    let li = document.createElement("li");
    li.innerText = d.type + " at " + d.location;
    list.appendChild(li);
  });
});