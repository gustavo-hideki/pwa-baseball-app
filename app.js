firebase.auth().signInAnonymously().catch(err => console.error(err));

const usersRef = db.collection("usuarios");
const eventsRef = db.collection("eventos");

const usernameInput = document.getElementById("username");
const saveUsernameBtn = document.getElementById("save-username");
const presenceSection = document.getElementById("presence-section");
const userSetup = document.getElementById("user-setup");
const eventsList = document.getElementById("events-list");

saveUsernameBtn.addEventListener("click", async () => {
  const name = usernameInput.value.trim();
  if (!name) return alert("Digite seu nome");
  
  const uid = firebase.auth().currentUser.uid;

  await usersRef.doc(uid).set({
    nome: name,
    presencas: 0,
    faltas: 0
  }, { merge: true });

  localStorage.setItem("username", name);
  userSetup.classList.add("hidden");
  presenceSection.classList.remove("hidden");
});

firebase.auth().onAuthStateChanged(async user => {
  if (user) {
    const localName = localStorage.getItem("username");
    if (localName) {
      userSetup.classList.add("hidden");
      presenceSection.classList.remove("hidden");
    }
    loadEvents();
  }
});

function loadEvents() {
  eventsRef.onSnapshot(snapshot => {
    eventsList.innerHTML = "";
    snapshot.forEach(doc => {
      const ev = doc.data();
      const evCard = document.createElement("div");
      evCard.className = "card";
      evCard.innerHTML = `
        <h3>${ev.nome} - ${ev.data} ${ev.hora || ""}</h3>
        <button class="present">Presente</button>
        <button class="absent">Ausente</button>
      `;
      const presentBtn = evCard.querySelector(".present");
      const absentBtn = evCard.querySelector(".absent");

      presentBtn.onclick = () => markPresence(doc.id, true);
      absentBtn.onclick = () => {
        const just = prompt("Digite a justificativa (máx. 200 caracteres):");
        if (just && just.length <= 200) markPresence(doc.id, false, just);
      };

      eventsList.appendChild(evCard);
    });
  });
}

async function markPresence(eventId, presente, justificativa = "") {
  const uid = firebase.auth().currentUser.uid;
  const eventDoc = eventsRef.doc(eventId).collection("presencas").doc(uid);

  await eventDoc.set({ presente, justificativa }, { merge: true });

  const userDoc = usersRef.doc(uid);
  if (presente) {
    await userDoc.update({ presencas: firebase.firestore.FieldValue.increment(1) });
  } else {
    await userDoc.update({ faltas: firebase.firestore.FieldValue.increment(1) });
  }
}
