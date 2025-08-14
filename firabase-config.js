// Configuração do Firebase da sua aplicação web
const firebaseConfig = {
  apiKey: "AIzaSyDUOqo_StV0c2utAlAlEBfseSn72IgD6n4",
  authDomain: "presenca-beisebol.firebaseapp.com",
  projectId: "presenca-beisebol",
  storageBucket: "presenca-beisebol.firebasestorage.app",
  messagingSenderId: "530868990326",
  appId: "1:530868990326:web:5aabd3268e6677d383ca57"
};

// Inicializa Firebase
firebase.initializeApp(firebaseConfig);

// Referências principais para usar no app.js
const db = firebase.firestore();
const auth = firebase.auth();
