const Salon = require("../models/salonModel");
const WorkingHours = require("../models/workingHoursModel")

const workingHoursController = {
    create: async (req, res) => {
        const {days} = req.body;
        const userId = req.user.id;
        const salon = await Salon.findOne({where: {user_id: userId}});
        try {
            await WorkingHours.destroy({where: {salon_id: salon.id}});
            const data = []
            days.forEach((day) => {
                data.push( {
                    ...day,
                    salon_id: salon.id
                })
            });
            
            const newEntity = await WorkingHours.bulkCreate(data);
            res.status(201).json({
                success: true,
                message: "Working Hours saved successfully!",
                data: newEntity
            })
        } catch (error) {
            console.log(error);
            
            res.status(500).json({
                success: false,
                message: "internal server error!",
                error: error.message
            })
        }
    },

    getAll: async (req, res) => {
        const userId = req.user.id;
        const salon = await Salon.findOne({where: {user_id: userId}});
        try {
            const newEntity = await WorkingHours.findAll({where: {salon_id: salon.id}});
            res.status(201).json({
                success: true,
                message: "Working Hours fetched successfully!",
                data: newEntity
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "internal server error!",
                error: error.message
            })
        }
    },
};

module.exports = workingHoursController;