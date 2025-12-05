const baseUrl = 'http://13.233.193.246:5000'
const loginForm = document.querySelector('#login-form');
const signupForm = document.querySelector('#signup-form');
const redirectToSignup = document.querySelector('#redirect-to-signup');
const redirectToLogin = document.querySelector('#redirect-to-login');
const backBtn = document.querySelector('#backward');
const showPasswordBtn = document.querySelector('#hide-show-pass');
const popup = document.getElementById("popup");
const personalBtn = document.getElementById("personalBtn");
const businessBtn = document.getElementById("businessBtn");

if(loginForm){
    loginForm.addEventListener("submit", async(e) => {
        e.preventDefault();
        const email = document.querySelector('#email').value;
        const password = document.querySelector('#password').value;

        const loginCredentials = {email: email, password: password};
        
        try {
            const login = await axios.post(`${baseUrl}/api/user/login`, loginCredentials);
            const res = login.data;
            if(res.success === false) {
                showToast(res.message, "error")
            }
            showToast(res.message, "success");
            localStorage.setItem("user-details", JSON.stringify(res.user));
            localStorage.setItem("jwt", res.token);
            setTimeout(() => {
                window.location.href = "/"
            },1000);
        } catch (error) {
            showToast(error.response ? error.response.data : error.message, "error")
        }
    })
}

if (redirectToSignup) {
  redirectToSignup.addEventListener("click", (e) => {
    e.preventDefault();
    popup.style.display = "flex";
  });
}

if(signupForm){
    signupForm.addEventListener("submit", async(e) => {
        e.preventDefault();
        const name = document.querySelector('#user-name').value;
        const mobile = document.querySelector('#user-mobile').value;
        const email = document.querySelector('#user-email').value;
        const password = document.querySelector('#user-password').value;
        const accountType = localStorage.getItem("accountType") || "personal";
        let role = "customer";
        if(accountType === "business") {
            role = "business_owner";
        }
        const userCredentials = {name, mobile, email, password, account_type: accountType, role: role};
        console.log(userCredentials);
        try {
            const signup = await axios.post(`${baseUrl}/api/user/signup`, userCredentials);
            console.log(signup);
            
            const res = signup.data;
            console.log(res);
            
            if(res.success === false) {
                showToast(res.message, "error")
                console.log(res.message);
                
            } else if( res.success === true ){
                showToast(res.message, "success");
                setTimeout(() => {
                    window.location.href = "/auth"
                }, 5000);
            }
            
        } catch (error) {
            showToast(error.response ? error.response.data : error.message, "error")
        }
    })
}

if(redirectToLogin){
    redirectToLogin.addEventListener("click", (e) => {
        e.preventDefault();
        const loginSection = document.querySelector('#login');
        const signupSection = document.querySelector('#signup');

        loginSection.classList.remove("hidden");
        signupSection.classList.add("hidden");
    })
}

if(backBtn){
    backBtn.addEventListener("click", () => {
        window.location.href = `${baseUrl}/`;
    })
}

if(showPasswordBtn){
    showPasswordBtn.addEventListener("click", () => {
        const passwordInput = document.querySelectorAll('.password');
        passwordInput.forEach(input => {
            input.type = input.type === "password" ? "text" : "password";
        });
        if(showPasswordBtn.classList.contains("fa-eye")){
            showPasswordBtn.classList.remove("fa-eye");
            showPasswordBtn.classList.add("fa-eye-slash");
        } else {
            showPasswordBtn.classList.remove("fa-eye-slash");
            showPasswordBtn.classList.add("fa-eye");
        }
    })
}

// handlers or helper functions


// handle popup selections
[personalBtn, businessBtn].forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const type = e.target.id === "personalBtn" ? "personal" : "business";
    localStorage.setItem("accountType", type); // store selection

    popup.style.display = "none";

    // now toggle login/signup sections
    const loginSection = document.querySelector("#login");
    const signupSection = document.querySelector("#signup");

    signupSection.classList.remove("hidden");
    loginSection.classList.add("hidden");
  });
});

// optional: close on outside click
popup.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});
