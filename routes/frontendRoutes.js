const path = require("path");

const routes = [
    {url: "/home", file: "../view/index.html"},
    {url: "/auth", file: "../view/src/pages/auth.html"},
    {url: "/profile", file: "../view/src/pages/userProfile.html"},
    {url: "/salon/details", file: "../view/src/pages/salon.html"},
    {url: "/search/best-match", file: "../view/src/pages/searchSalon.html"},
    {url: "/admin", file: "../view/src/pages/adminPannel.html"},
    {url: "/admin/dashboard", file: "../view/src/pages/owenerDashboard.html"},
    {url: "/admin/salon/register", file: "../view/src/pages/salonRegistration.html"},
    {url: "/admin/salon/profile", file: "../view/src/pages/salonProfile.html"},
    {url: "/admin/salon/services/manage", file: "../view/src/pages/manageServices.html"},
    {url: "/admin/salon/staff/manage", file: "../view/src/pages/manageStaff.html"},
    {url: "/admin/salon/working-hours/manage", file: "../view/src/pages/workingHours.html"},
    {url: "/admin/salon/bookings-appointments", file: "../view/src/pages/bookingAppointments.html"},
    {url: "/admin/salon/calender", file: "../view/src/pages/calender.html"},
    {url: "/admin/salon/analytics-report", file: "../view/src/pages/analyticsReport.html"},
    {url: "/about", file: "../view/src/pages/aboutUs.html"},
    {url: "/contact-us", file: "../view/src/pages/contactUs.html"},
    {url: "/login", file: "../view/src/pages/login.html"},
    {url: "/signup", file: "../view/src/pages/signUp.html"},
    {url: "/dashboard", file: "../view/src/pages/customerDashboard.html"},
    {url: "/appointment", file: "../view/src/pages/appointment.html"},
    {url: "/booking/appointment", file: "../view/src/pages/bookings.html"},
    {url: "/booking/confirmation", file: "../view/src/pages/bookingConfirmation.html"},
    {url: "/appointment/history", file: "../view/src/pages/appointmentHistory.html"},
    {url: "/favorite", file: "../view/src/pages/favorite.html"},
];

module.exports = (app) => {
    routes.forEach(({ url, file }) => {
      app.get(url, (req, res) => {
        res.sendFile(path.join(__dirname, file));
      });
    });
}