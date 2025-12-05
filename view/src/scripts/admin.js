
const baseUrl1 = `http://13.233.193.246:5000`
let data = {
  profile: {
  },
  services: [
    { id: 1, name: "Haircut", duration: "30 min", price: "$30" },
  ],
  staff: [
    {
      id: 1,
      name: "John Doe",
      role: "Senior Stylist",
      email: "john@mybusiness.com",
    },
    {
      id: 2,
      name: "Jane Smith",
      role: "Therapist",
      email: "jane@mybusiness.com",
    },
  ],
  appointments: [
    {
      id: 1,
      client: "Alice Johnson",
      service: "Haircut",
      staff: "John Doe",
      date: "2025-11-23",
      time: "10:00",
      status: "Confirmed",
    },
    {
      id: 2,
      client: "Bob Williams",
      service: "Massage",
      staff: "Jane Smith",
      date: "2025-11-23",
      time: "14:00",
      status: "Pending",
    },
  ],
};

let currentModal = { type: "", item: null };

window.addEventListener('DOMContentLoaded', async(e) => {
    e.preventDefault();
    const jwt = localStorage.getItem('jwt');

    if (jwt) {
        goToLogin.style.display = 'none';
        loginMenu.style.display = 'none';
        profileMenu.classList.remove('hidden');
    } else {
        window.location.href = "/"
    };
    const businessDetails = null;
    try {
        businessDetails = await axios.get(`${baseUrl1}/api/business-info/get`, {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        });
        data.profile = businessDetails.data.data;
    } catch (error) {
        console.log("error");
        
    }
    console.log(businessDetails);
    
    console.log(data.profile);
    
    appendReviews()
});

function switchTab(tab) {
  document
    .querySelectorAll(".tab")
    .forEach((t) => t.classList.remove("active"));
  document
    .querySelectorAll(".content")
    .forEach((c) => c.classList.add("hidden"));

  event.target.closest(".tab").classList.add("active");
  document.getElementById(`${tab}-content`).classList.remove("hidden");

  render();
}

function render() {
  renderProfile();
  renderServices();
  renderStaff();
  renderAppointments();
}

function renderProfile() {
  const info = document.getElementById("profile-info");
  info.innerHTML = `
                <div class="profile-item">
                    <span class="profile-label">Name:</span>
                    <span class="profile-value">${data.profile.name}</span>
                </div>
                <div class="profile-item">
                    <span class="profile-label">Business Type:</span>
                    <span class="profile-value">${data.profile.business_type}</span>
                </div>
                <div class="profile-item">
                    <span class="profile-label">Phone:</span>
                    <span class="profile-value">${data.profile.phone}</span>
                </div>
                <div class="profile-item">
                    <span class="profile-label">Address:</span>
                    <span class="profile-value">${data.profile.address}</span>
                </div>
                <div class="profile-item">
                    <span class="profile-label">Team Size:</span>
                    <span class="profile-value">${data.profile.team_members_count}</span>
                </div>
            `;
}

function renderServices() {
  const tbody = document.getElementById("services-table");
  tbody.innerHTML = data.services
    .map(
      (service) => `
                <tr>
                    <td>${service.name}</td>
                    <td>${service.duration}</td>
                    <td>${service.price}</td>
                    <td>
                        <div class="actions">
                            <button class="btn-icon" onclick="openModal('service', ${service.id})">
                                <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                </svg>
                            </button>
                            <button class="btn-icon" onclick="deleteItem('services', ${service.id})" style="color: #dc2626;">
                                <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                            </button>
                        </div>
                    </td>
                </tr>
            `
    )
    .join("");
}

function renderStaff() {
  const tbody = document.getElementById("staff-table");
  tbody.innerHTML = data.staff
    .map(
      (member) => `
                <tr>
                    <td>${member.name}</td>
                    <td>${member.email}</td>
                    <td>${member.role}</td>
                    <td>
                        <div class="actions">
                            <button class="btn-icon" onclick="openModal('staff', ${member.id})">
                                <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                </svg>
                            </button>
                            <button class="btn-icon" onclick="deleteItem('staff', ${member.id})" style="color: #dc2626;">
                                <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                            </button>
                        </div>
                    </td>
                </tr>
            `
    )
    .join("");
}

function renderAppointments() {
  const tbody = document.getElementById("appointments-table");
  tbody.innerHTML = data.appointments
    .map(
      (apt) => `
                <tr>
                    <td>${apt.client}</td>
                    <td>${apt.service}</td>
                    <td>${apt.staff}</td>
                    <td>${apt.date}</td>
                    <td>${apt.time}</td>
                    <td><span class="status status-${apt.status.toLowerCase()}">${
        apt.status
      }</span></td>
                    <td>
                        <div class="actions">
                            <button class="btn-icon" onclick="openModal('appointment', ${
                              apt.id
                            })">
                                <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                </svg>
                            </button>
                            <button class="btn-icon" onclick="deleteItem('appointments', ${
                              apt.id
                            })" style="color: #dc2626;">
                                <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                            </button>
                        </div>
                    </td>
                </tr>
            `
    )
    .join("");
}

function openModal(type, id = null) {
  currentModal.type = type;
  let item = null;

  if (id && type !== "profile") {
    const arrayName =
      type === "service"
        ? "services"
        : type === "staff"
        ? "staff"
        : "appointments";
    item = data[arrayName].find((i) => i.id === id);
    currentModal.item = item;
  } else if (type === "profile") {
    item = data.profile;
    currentModal.item = item;
  }

  const titles = {
    profile: "Edit Business Profile",
    service: item ? "Edit Service" : "Add Service",
    staff: item ? "Edit Staff Member" : "Add Staff Member",
    appointment: item ? "Edit Appointment" : "Add Appointment",
  };

  document.getElementById("modal-title").textContent = titles[type];
  document.getElementById("modal-body").innerHTML = getModalForm(type, item);
  document.getElementById("modal").classList.add("active");
}

function getModalForm(type, item) {
  if (type === "profile") {
    return `
                    <div class="form-group">
                        <label>Business Name</label>
                        <input type="text" id="name" value="${item.name}" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="email" value="${item.email}" required>
                    </div>
                    <div class="form-group">
                        <label>Phone</label>
                        <input type="tel" id="phone" value="${item.phone}" required>
                    </div>
                    <div class="form-group">
                        <label>Address</label>
                        <input type="text" id="address" value="${item.address}" required>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea id="description" required>${item.description}</textarea>
                    </div>
                    <div class="form-actions">
                        <button class="btn btn-primary" onclick="saveModal()">Save</button>
                        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    </div>
                `;
  } else if (type === "service") {
    return `
                    <div class="form-group">
                        <label>Service Name</label>
                        <input type="text" id="name" value="${
                          item ? item.name : ""
                        }" required>
                    </div>
                    <div class="form-group">
                        <label>Duration</label>
                        <input type="text" id="duration" value="${
                          item ? item.duration : ""
                        }" placeholder="e.g., 30 min" required>
                    </div>
                    <div class="form-group">
                        <label>Price</label>
                        <input type="text" id="price" value="${
                          item ? item.price : ""
                        }" placeholder="e.g., $30" required>
                    </div>
                    <div class="form-actions">
                        <button class="btn btn-primary" onclick="saveModal()">Save</button>
                        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    </div>
                `;
  } else if (type === "staff") {
    return `
                    <div class="form-group">
                        <label>Name</label>
                        <input type="text" id="name" value="${
                          item ? item.name : ""
                        }" required>
                    </div>
                    <div class="form-group">
                        <label>Role</label>
                        <input type="text" id="role" value="${
                          item ? item.role : ""
                        }" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="email" value="${
                          item ? item.email : ""
                        }" required>
                    </div>
                    <div class="form-actions">
                        <button class="btn btn-primary" onclick="saveModal()">Save</button>
                        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    </div>
                `;
  } else if (type === "appointment") {
    return `
                    <div class="form-group">
                        <label>Client Name</label>
                        <input type="text" id="client" value="${
                          item ? item.client : ""
                        }" required>
                    </div>
                    <div class="form-group">
                        <label>Service</label>
                        <input type="text" id="service" value="${
                          item ? item.service : ""
                        }" required>
                    </div>
                    <div class="form-group">
                        <label>Staff Member</label>
                        <input type="text" id="staff" value="${
                          item ? item.staff : ""
                        }" required>
                    </div>
                    <div class="form-group">
                        <label>Date</label>
                        <input type="date" id="date" value="${
                          item ? item.date : ""
                        }" required>
                    </div>
                    <div class="form-group">
                        <label>Time</label>
                        <input type="time" id="time" value="${
                          item ? item.time : ""
                        }" required>
                    </div>
                    <div class="form-group">
                        <label>Status</label>
                        <select id="status" required>
                            <option value="Pending" ${
                              item && item.status === "Pending"
                                ? "selected"
                                : ""
                            }>Pending</option>
                            <option value="Confirmed" ${
                              item && item.status === "Confirmed"
                                ? "selected"
                                : ""
                            }>Confirmed</option>
                            <option value="Completed" ${
                              item && item.status === "Completed"
                                ? "selected"
                                : ""
                            }>Completed</option>
                            <option value="Cancelled" ${
                              item && item.status === "Cancelled"
                                ? "selected"
                                : ""
                            }>Cancelled</option>
                        </select>
                    </div>
                    <div class="form-actions">
                        <button class="btn btn-primary" onclick="saveModal()">Save</button>
                        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    </div>
                `;
  }
}

async function saveModal() {
  const type = currentModal.type;
  const item = currentModal.item;

  if (type === "profile") {
    data.profile = {
      name: document.getElementById("name").value,
      business_type: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      address: document.getElementById("address").value,
      team_members_count: document.getElementById("description").value,
    };
    const submitData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        description: document.getElementById("description").value,
    }
    const jwt = localStorage.getItem('jwt')
    console.log(jwt);
    
    try {
        const data = {
            business_name: submitData.name,
            address: submitData.address,
            contact_number: submitData.phone,
            business_category_id: 1,
            business_type: "team",
            team_members_count: submitData.description
        }
        await axios.post(`${baseUrl1}/api/business-info/add`, data, {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        });
        console.log("submited");
        
    } catch (error) {
        console.log("Error not submiting", error);
        
    }
  } else if (type === "service") {
    const serviceData = {
      name: document.getElementById("name").value,
      duration: document.getElementById("duration").value,
      price: document.getElementById("price").value,
    };

    if (item) {
      const index = data.services.findIndex((s) => s.id === item.id);
      data.services[index] = { ...serviceData, id: item.id };
    } else {
      data.services.push({ ...serviceData, id: Date.now() });
    }
  } else if (type === "staff") {
    const staffData = {
      name: document.getElementById("name").value,
      role: document.getElementById("role").value,
      email: document.getElementById("email").value,
    };

    if (item) {
      const index = data.staff.findIndex((s) => s.id === item.id);
      data.staff[index] = { ...staffData, id: item.id };
    } else {
      data.staff.push({ ...staffData, id: Date.now() });
    }
  } else if (type === "appointment") {
    const appointmentData = {
      client: document.getElementById("client").value,
      service: document.getElementById("service").value,
      staff: document.getElementById("staff").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      status: document.getElementById("status").value,
    };

    if (item) {
      const index = data.appointments.findIndex((a) => a.id === item.id);
      data.appointments[index] = { ...appointmentData, id: item.id };
    } else {
      data.appointments.push({ ...appointmentData, id: Date.now() });
    }
  }

  closeModal();
  render();
}

function closeModal() {
  document.getElementById("modal").classList.remove("active");
  currentModal = { type: "", item: null };
}

function deleteItem(type, id) {
  if (confirm("Are you sure you want to delete this item?")) {
    data[type] = data[type].filter((item) => item.id !== id);
    render();
  }
}

// Initial render
render();
