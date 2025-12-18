const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];




// Mostro in pagina le cards dei membri del team
const Output = document.querySelector(".team-container");

// Richiamo funzione per far spuntare in pagina le cards membri
Cards(teamMembers, Output);

// Seleziono elementi form
const form = document.getElementById("member-form");
const newName = document.getElementById('name');
const newRole = document.getElementById('role');
const newEmail = document.getElementById('email');
const newImage = document.getElementById('image');


// Evento al submit sul form per aggiungere nuovo membro, richiamando la funzione addMember
form.addEventListener("submit", addMember);


// FUNZIONI

// Funzione per mostrare le cards in pagina
function Cards(Array, Output) {
  let cards = "";

  for (let i = 0; i < Array.length; i++) {
    const Member = Array[i];
    cards += createCard(Member);
  }
 Output.innerHTML = cards;
};

// Funzione che genera la card
function createCard(member) {
  // Genero l'HTML della singola card
  const card = `<div class="team-card d-flex">
                <div class="card-image">
                <img src="${member.img}" alt="${member.name}">
                </div>
                <div class="card-text">
                <h3>${member.name}</h3>
                <p>${member.role}</p>
                <p class="text-info">${member.email}</p>
               </div>
              </div>`;

  return card;
}