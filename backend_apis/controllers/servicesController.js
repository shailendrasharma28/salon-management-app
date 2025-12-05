const Salon = require("../models/salonModel");
const Services = require("../models/servicesModel");

const servicesController = {
    create: async (req, res) => {
        const userId = req.user.id;
        try {
            const service = await Services.create({...req.body, user_id: userId});
            res.status(201).json({
                success: true,
                message: "Service created successfully",
                data: service
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Error creating service",
                error: error.message
            });
        }
    },

    getAll: async (req, res) => {
        const userId = req.user.id;
        try {
            const salon = await Salon.findOne({where: {user_id: userId}});
            if(!salon){
                return res.status(404).json({
                    success: false,
                    message: "No salon found!"
                })
            }
            const services = await Services.findAll({ where: { salon_id: salon.id } });
            res.status(200).json({
                success: true,
                message: "Services retrieved successfully",
                data: services
            });
        } catch (error) {
            console.log(error);
            
            res.status(500).json({
                success: false,
                message: "Error retrieving services",
                error: error.message
            });
        }
    },

    getById: async (req, res) => {
        const { id } = req.params;
        try {
            const service = await Services.findByPk(id);
            if (!service) {
                return res.status(404).json({
                    success: false,
                    message: "Service not found"
                });
            }
            res.status(200).json({
                success: true,
                message: "Service retrieved successfully",
                data: service
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Error retrieving service",
                error: error.message
            });
        }
    },

    update: async (req, res) => {
        const { id } = req.params;
        try {
            const [updated] = await Services.update(req.body, {
                where: { id }
            });
            if (!updated) {
                return res.status(404).json({
                    success: false,
                    message: "Service not found"
                });
            }
            res.status(200).json({
                success: true,
                message: "Service updated successfully"
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Error updating service",
                error: error.message
            });
        }
    },

    delete: async (req, res) => {
        const { id } = req.params;
        try {
            const deleted = await Services.destroy({
                where: { id }
            });
            if (!deleted) {
                return res.status(404).json({
                    success: false,
                    message: "Service not found"
                });
            }
            res.status(200).json({
                success: true,
                message: "Service deleted successfully"
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Error deleting service",
                error: error.message
            });
        }
    }
};

module.exports = servicesController;