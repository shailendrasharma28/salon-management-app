const userData = {
  name: "John Doe",
  email: "john.doe@gmail.com",
  phone: "+971 500000000",
  gender: "male",
  profileImg: "https://i.pravatar.cc/150?img=12",
};

document.getElementById("name").value = userData.name;
document.getElementById("email").value = userData.email;
document.getElementById("phone").value = userData.phone;
document.getElementById("gender").value = userData.gender;
document.getElementById("profileImage").src = userData.profileImg;

document.getElementById("imageUpload").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      document.getElementById("profileImage").src = reader.result;
    };
    reader.readAsDataURL(file);
  }
});


document.getElementById("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const updatedUser = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    gender: document.getElementById("gender").value,
  };
  console.log("Updated Profile:", updatedUser);
  alert("Profile updated successfully!");
});

document.getElementById("profile-menu").addEventListener("click", (e) => {
  e.preventDefault();
  window.location.href = `/`
})