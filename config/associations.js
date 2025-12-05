const User = require("../backend_apis/models/userModel");
const Salon = require("../backend_apis/models/salonModel");
const Services = require("../backend_apis/models/servicesModel");
const TeamMember = require("../backend_apis/models/teamModel");
const WorkingHours = require("../backend_apis/models/workingHoursModel");
const Appointments = require("../backend_apis/models/appointmentModel");
const FavoriteSalon = require("../backend_apis/models/favoriteSalonsModel");

module.exports = () => {
    User.hasMany(Salon, {foreignKey: "user_id", onDelete: "CASCADE", onUpdate: "CASCADE"});
    Salon.belongsTo(User, {foreignKey: "user_id"});

    User.hasMany(FavoriteSalon, { foreignKey: "user_id", onDelete: "CASCADE", onUpdate: "CASCADE"});
    FavoriteSalon.belongsTo(User, { foreignKey: "user_id" });

    Salon.hasMany(FavoriteSalon, { foreignKey: "salon_id", onDelete: "CASCADE", onUpdate: "CASCADE"});
    FavoriteSalon.belongsTo(Salon, { foreignKey: "salon_id" });

    Salon.hasMany(Services, {foreignKey: "salon_id", as: "services", onDelete: "CASCADE", onUpdate: "CASCADE"});
    Services.belongsTo(Salon, {foreignKey: "salon_id"});

    Salon.hasMany(WorkingHours, {foreignKey: "salon_id", as: "workingHours", onDelete: "CASCADE", onUpdate: "CASCADE"})
    WorkingHours.belongsTo(Salon, {foreignKey: "salon_id"});

    Salon.hasMany(TeamMember, {foreignKey: "salon_id", onDelete: "CASCADE", onUpdate: "CASCADE"});
    TeamMember.belongsTo(Salon, {foreignKey: "salon_id"});

    TeamMember.belongsToMany(Services, {through: "StaffServices", foreignKey: "team_member_id", otherKey: "service_id", onDelete: "CASCADE", onUpdate: "CASCADE"});
    Services.belongsToMany(TeamMember, {through: "StaffServices", foreignKey: "service_id", otherKey: "team_member_id", onDelete: "CASCADE", onUpdate: "CASCADE"});

    Appointments.belongsTo(Salon, { foreignKey: "salon_id", onDelete: "CASCADE",});
    Appointments.belongsTo(User, { as: "customer", foreignKey: "customer_id", onDelete: "CASCADE",});
    Appointments.belongsTo(Services, { foreignKey: "service_id", onDelete: "CASCADE",});

};