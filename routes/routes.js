const routes = [
    {path: "/api/user", module: "../backend_apis/routes/userRoutes"},
    {path: "/api/service", module: "../backend_apis/routes/servicesRoutes"},
    {path: "/api/salon", module: "../backend_apis/routes/salonRoutes"},
    {path: "/api/salon/working-hours", module: "../backend_apis/routes/workingHoursRoutes"},
    {path: "/api/booking", module: "../backend_apis/routes/bookingRoutes"},
    {path: "/api/staff", module: "../backend_apis/routes/staffRoutes"},
]

module.exports = (app) => {
  routes.forEach(({ path, module }) => {
    app.use(path, require(module));
  });
};