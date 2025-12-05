// const { showToast } = require("../src/scripts/toast");

const baseUrl = `http://13.233.193.246:5000`
const header = document.querySelector('nav');
const logo = document.querySelector('#main-logo');
const goToLogin = document.getElementById('go-to-login');
const loginMenu = document.getElementById('login-menu');
const profileMenu = document.getElementById('profile-menu');
const dropdown = document.getElementById("profile-dropdown");
const dropdownIcon = document.getElementById("profile-dropdown-icon");
const goToProfile = document.getElementById("go-to-profile");
const logout = document.getElementById("logout-btn");


const sections = {
  recommended: []
};

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) { 
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

window.addEventListener('DOMContentLoaded', async(e) => {
    e.preventDefault();
    const jwt = localStorage.getItem('jwt');

    if (jwt) {
        goToLogin.style.display = 'none';
        loginMenu.style.display = 'none';
        profileMenu.classList.remove('hidden');
    };

      let businesses = null;

  try {
    businesses = await axios.get(`${baseUrl}/api/business-info/get-all`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });

    sections.recommended = businesses.data.data;
  } catch (error) {
    console.log("error");
  }

  console.log(sections.recommended);
  appendSectionsToUI();
});

if(logo){
  logo.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = "/"
  })
}

profileMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdown.classList.toggle("hidden");
  dropdownIcon.classList.remove("fa-caret-down");
  dropdownIcon.classList.add("fa-caret-up");
});

// Close dropdown if clicked outside
document.addEventListener("click", () => {
  dropdown.classList.add("hidden");
  dropdownIcon.classList.remove("fa-caret-up");
  dropdownIcon.classList.add("fa-caret-down");
});


goToLogin.addEventListener('click', () => {
    window.location.href = `${baseUrl}/auth`;
});

// dynamically append
function appendSectionsToUI() {
  Object.entries(sections).forEach(([sectionId, items]) => {
    const container = document.querySelector(`#${sectionId} .salon-list`);

    if (!container) {
      console.log("Section not found:", sectionId);
      return;
    }

    items.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("salon-card");

      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="salon-info">
          <div class="rating"><i class="fa-solid fa-star"></i>${item.rating} <span style="color:#777;">(${item.reviews})</span></div>
          <h3>${item.name}</h3>
          <p class="location">${item.address}</p>
          <span class="category">${item.category}</span>
        </div>
      `;

      card.addEventListener("click", () => {
        window.location.href = "/salon";
      });

      container.appendChild(card);
    });
  });
}

if(goToProfile){
  goToProfile.addEventListener("click", (e) => {
    e.preventDefault;
    window.location.href = "/profile"
  })
}

if(logout){
  logout.addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.clear();
    window.location.href = "/auth"
  })
}
const salonLists = document.getElementsByClassName("salon-card");

Array.from(salonLists).forEach(list => {
  list.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "/salon";
  });
});
