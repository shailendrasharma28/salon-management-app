const TeamMember = require("../models/teamModel");

const staffController = {

  getStaff: async (req, res) => {
    try {
      const { salonId } = req.params;

      const staff = await TeamMember.findAll({
        where: { salon_id: salonId },
        order: [["createdAt", "DESC"]],
      });

      res.json({
        success: true,
        data: staff,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  addStaff: async (req, res) => {
    try {
      const { salon_id, name, role, phone, email } = req.body;

      if (!salon_id || !name || !role || !phone)
        return res.status(400).json({
          success: false,
          message: "Required fields missing",
        });

      const newStaff = await TeamMember.create({
        salon_id,
        name,
        role,
        phone,
        email,
      });

      res.status(201).json({
        success: true,
        message: "Staff member added",
        data: newStaff,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  updateStaff: async (req, res) => {
    try {
      const { id } = req.params;

      const updated = await TeamMember.update(req.body, {
        where: { id },
      });

      res.json({
        success: true,
        message: "Staff updated",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },

  deleteStaff: async (req, res) => {
    try {
      const { id } = req.params;

      await TeamMember.destroy({ where: { id } });

      res.json({
        success: true,
        message: "Staff removed",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  },
};

module.exports = staffController;