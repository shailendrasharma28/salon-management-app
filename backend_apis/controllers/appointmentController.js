const { col, Op } = require("sequelize");
const Appointments = require("../models/appointmentModel");
const User = require("../models/userModel");
const Salon = require("../models/salonModel");
const Services = require("../models/servicesModel");

const appointmentController = {
  create: async (req, res) => {
    const user = req.user;
    try {
      const body = req.body;
      const appointment = await Appointments.create({
        ...body,
        customer_id: user.id,
      });
      return res.status(201).json({ success: true, data: appointment });
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  },

  getAll: async (req, res) => {
    const user = req.user;
    const { status } = req.query;
    let whereClause = { customer_id: user.id };
    if (status === "all") {
      whereClause = { customer_id: user.id };
    } else if (status === "pending") {
      whereClause = {
        customer_id: user.id,
        status: { [Op.in]: ["pending", "upcoming"] },
      };
    } else if (status === "completed") {
      whereClause = { customer_id: user.id, status: "completed" };
    } else if (status === "cancelled") {
      whereClause = { customer_id: user.id, status: "cancelled" };
    }
    try {
      const data = await Appointments.findAll({
        where: whereClause,
        attributes: [
          "id",
          "status",
          "appointment_date",
          "appointment_time",
          [col("Salon.name"), "salon_name"],
          [col("Salon.id"), "salon_id"],
          [col("Salon.address"), "address"],
          [col("Salon.pricing"), "pricing"],
          [col("Salon.contact_number"), "phone"],
          [col("Service.service_name"), "service_name"],
          [col("Service.prices"), "price"],
        ],
        include: [
          { model: User, attributes: [], as: "customer" },
          { model: Salon, attributes: [] },
          { model: Services, attributes: [] },
        ],
      });
      return res.json({ success: true, data });
    } catch (error) {
      console.log(error);

      return res.status(500).json({ success: false, error: error.message });
    }
  },

  getBookingsBySalon: async (req, res) => {
    try {
      const user = req.user;

      const salon = await Salon.findOne({ where: { user_id: user.id } });
      if (!salon) return res.status(404).json({ success: false, message: "Salon not found for this user" });

      const where = { salon_id: salon.id };

      const { date, status, service, search } = req.query;

      if (date) {
        where.date = date;
      }

      if (status) {
        where.status = status;
      }

      if (service) {
        where.service = service;
      }

      const rawBookings = await Appointments.findAll({
        where,
        attributes: {include: [
          [col("Salon.name"), "salon_name"],
          [col("customer.name"), "customer_name"],
          [col("customer.mobile"), "mobile"],
          [col("Service.service_name"), "service_name"],
          [col("Service.prices"), "price"],
        ]},
        include: [
          { model: Salon, attributes: [] },
          { model: User, attributes: [], as: "customer",},
          { model: Services, attributes: [] },
        ],
        order: [["appointment_date", "ASC"], ["appointment_time", "ASC"]],
      });
      
      let bookings = rawBookings;
      if (search) {
        const q = String(search).toLowerCase();
        bookings = bookings.filter((b) => {
          const name = (b.customer_name || b.customerName || b["customer_name"] || "").toString().toLowerCase();
          return name.includes(q);
        });
      }

      return res.json({ success: true, data: bookings });
    } catch (error) {
      console.error("getBookingsBySalon:", error);
      return res.status(500).json({ success: false, error: error.message });
    }
  },

  getStats: async (req, res) => {
    try {
      const user = req.user;

      const salon = await Salon.findOne({ where: { user_id: user.id } });
      if (!salon) return res.status(404).json({ success: false, message: "Salon not found for this user" });

      const todayStr = new Date().toISOString().split("T")[0];

      // We'll perform counts with Sequelize
      const totalToday = await Appointments.count({
        where: { salon_id: salon.id, date: todayStr },
      });

      const pendingCount = await Appointments.count({
        where: { salon_id: salon.id, status: "pending" },
      });

      const confirmedCount = await Appointments.count({
        where: { salon_id: salon.id, status: "confirmed" },
      });

      const completedCount = await Appointments.count({
        where: { salon_id: salon.id, status: "completed" },
      });

      return res.json({
        success: true,
        data: {
          today: totalToday,
          pending: pendingCount,
          confirmed: confirmedCount,
          completed: completedCount,
        },
      });
    } catch (error) {
      console.error("getStats:", error);
      return res.status(500).json({ success: false, error: error.message });
    }
  },

  getById: async (req, res) => {
    const user = req.user;
    try {
      const { id } = req.params;
      const data = await Appointments.findOne({
        where: { id },
        attributes: {
          include: [
            [col("Salon.name"), "salon_name"],
            [col("Service.service_name"), "service_name"],
            [col("Service.prices"), "prices"],
          ],
        },
        include: [
          { model: Salon, attributes: [] },
          { model: Services, attributes: [] },
        ],
      });
      if (!data)
        return res
          .status(404)
          .json({ success: false, message: "Appointment not found" });
      return res.json({ success: true, data });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ success: false, error: error.message });
    }
  },

  update: async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await Appointments.update(req.body, { where: { id } });
      if (!updated)
        return res.status(404).json({ success: false, message: "Appointment not found" });
      return res.json({
        success: true,
        data: {id: id},
      });
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  },

  cancel: async (req, res) => {
    try {
      const { id } = req.params;
      const [updated] = await Appointments.update(
        { status: "cancelled" },
        { where: { id } }
      );
      if (!updated)
        return res
          .status(404)
          .json({ success: false, message: "Appointment not found" });
      return res.json({ success: true, updated });
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  },

  remove: async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await Appointments.destroy({ where: { id } });
      if (!deleted)
        return res
          .status(404)
          .json({ success: false, message: "Appointment not found" });
      return res.json({ success: true });
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  },
};

module.exports = appointmentController;