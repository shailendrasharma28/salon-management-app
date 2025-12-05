const express = require('express');
const frontendRoutes = require('./routes/frontendRoutes');
const path = require('path');
const routes = require('./routes/routes');
const sequelize = require('./config/db-connection');
const associations = require('./config/associations');
const app = express();

require('dotenv').config({quiet: true});
const PORT = process.env.PORT || 4000;
associations();
require('./middlewares/midlewares')(app)
app.use('/uploads', express.static('uploads'));
app.use(express.static(path.join(__dirname, './view')));
app.use(express.static(path.join(__dirname, '/view/public')));
app.use(express.static(path.join(__dirname, './view/src')));
app.use(express.static(path.join(__dirname, './view/src/pages')));

app.get("/", (req, res) => {
    res.redirect(`http://localhost:3000/homepage`)
});
app.use((req, res, next) => {
  console.log(`${req.method}: ${req.url}`);
  next();
})
routes(app);
frontendRoutes(app);

sequelize.sync({alter: true})
.then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
})
.catch ((error) => {
    console.log("Error syncing database!", error);
    process.exit(1);
})