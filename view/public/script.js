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
const salonLists = document.getElementsByClassName("salon-card");
const goToBusiness = document.getElementById("switch-to-business");
const homeSearch = document.getElementById("home-search-btn");

const reviewsData = [
  {
    stars: 5,
    title: "The best booking system",
    text: "Great experience, easy to book. Paying for treatments is so convenient — no cash or cards needed!",
    user: {
      name: "Lucy",
      location: "London, UK",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
  },
  {
    stars: 5,
    title: "Easy to use & explore",
    text: "Fresha's reminders make life so much easier. I also found a few good barbershops that I didn’t know existed.",
    user: {
      name: "Dan",
      location: "New York, USA",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
  },
  {
    stars: 5,
    title: "Great for finding barbers",
    text: "I've been using Fresha for two years and it's by far the best booking platform I've used. Highly recommend it!",
    user: {
      name: "Dale",
      location: "Sydney, Australia",
      image: "https://randomuser.me/api/portraits/men/46.jpg",
    },
  },
  {
    stars: 5,
    title: "My go-to for self-care",
    text: "Fresha is my go-to app for massages and facials. I can easily find and book places near me — I love it!",
    user: {
      name: "Cameron",
      location: "Edinburgh, UK",
      image: "https://randomuser.me/api/portraits/women/47.jpg",
    },
  },
];

const sections = {
  recommended: [],
  // trendings added dynamically
};

// Header scroll effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// DOM Ready + API Fetch
window.addEventListener('DOMContentLoaded', async (e) => {
  e.preventDefault();

  const jwt = localStorage.getItem('jwt');

  if (jwt) {
    goToLogin.style.display = 'none';
    loginMenu.style.display = 'none';
    profileMenu.classList.remove('hidden');
  }

  let businesses = null;

  try {
    businesses = await axios.get(`${baseUrl}/api/business-info/get-all`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });

    sections.trendings = businesses.data.data;
  } catch (error) {
    console.log("error");
  }

  console.log(sections.trendings);

  appendReviews();
  appendSectionsToUI(); 
});

// Dropdown toggle
profileMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdown.classList.toggle("hidden");
  dropdownIcon.classList.replace("fa-caret-down", "fa-caret-up");
});

// Close dropdown when clicking outside
document.addEventListener("click", () => {
  dropdown.classList.add("hidden");
  dropdownIcon.classList.replace("fa-caret-up", "fa-caret-down");
});

if(logo){
  logo.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = "/"
  })
}

// Go to Login
goToLogin.addEventListener('click', () => {
  window.location.href = `${baseUrl}/auth`;
});

// Reviews Section
async function appendReviews() {
  const reviewsSection = document.getElementById("reviews");

  const container = document.createElement("div");
  container.className = "review-container";

  reviewsData.forEach((r) => {
    const card = document.createElement("div");
    card.className = "review-card";

    card.innerHTML = `
      <div class="review-stars">${"★".repeat(r.stars)}</div>
      <div class="review-title">${r.title}</div>
      <div class="review-text">${r.text}</div>
      <div class="review-user">
        <img src="${r.user.image}" alt="${r.user.name}">
        <div class="review-user-info">
          <div class="review-user-name">${r.user.name}</div>
          <div class="review-user-location">${r.user.location}</div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  reviewsSection.innerHTML = `<h2>Reviews</h2>`;
  reviewsSection.appendChild(container);
}

// Salon Cards Append (Dynamic)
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

// Profile
if (goToProfile) {
  goToProfile.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "/profile";
  });
}

// Switch to Business
if (goToBusiness) {
  goToBusiness.addEventListener("click", (e) => {
    e.preventDefault();
    const jwt = localStorage.getItem('jwt');
    if (jwt) window.location.href = "/admin";
  });
}

// Search
if (homeSearch) {
  homeSearch.addEventListener('click', (e) => {
    window.location.href = '/search/best-match';
  });
}

// Logout
if (logout) {
  logout.addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.clear();
    window.location.href = "/auth";
  });
}
