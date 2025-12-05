const { Op } = require("sequelize");
const Services = require("../models/servicesModel");
const WorkingHours = require("../models/workingHoursModel");
const Salon = require("../models/salonModel");
const FavoriteSalon = require("../models/favoriteSalonsModel");

const salonController = {
    addSalon: async (req, res) => {
        const userId = req.user.id;
        const userSalon = await Salon.findOne({ where: { user_id: userId } });
        try {
            if(userSalon){
                return res.status(400).json({
                    success: false,
                    message: "Business information already exists for this user." 
                });
            }
            const { name, description, contact_number, email, pricing, address, city, state, pincode, landmark, services } = req.body;
            const newSalon = await Salon.create({
                user_id: userId,
                name, 
                description, 
                contact_number, 
                email, 
                pricing, 
                address, 
                image: req.file ? req.file.filename : null,
                city, 
                state,
                pincode, 
                landmark,
            });
            if(newSalon){
                const servicesData = services.map((service) => {
                    return {
                        salon_id: newSalon.id,
                        service_name: service.service_name,
                        duration: service.duration,
                        prices: service.prices,
                    }
                });
                console.log(servicesData);
                const newServices = await Services.bulkCreate(servicesData);
                console.log(newServices);
                
            }
            return res.status(201).json({
                success: true,
                message: "Business information added successfully.",
                data: newSalon
            });
        } catch (error) {
            console.log(error);
            
            return res.status(500).json({
                success: false,
                message: "Internal server error.",
                error: error.message
            });
        }
    },

    getAllSalon: async (req, res) => {
        const {address} = req.query;
        let whereClause = {
            attributes: ["id", "name", "address", "rating", "reviews", "category", "pricing", "image"],
            include: [{model: Services, as: "services"}]
        };
        const search = address.split(" ").filter(Boolean);
        if(address === "null" ){
            whereClause = {
                attributes: ["id", "name", "address", "rating", "reviews", "category", "pricing", "image"],
                include: [{model: Services, as: "services"}]
            }
        } else if (address) {
            whereClause = {
                where: {[Op.or]: [{ city: { [Op.like]: `%${address}%` } }, {address: {[Op.or]: search.map(word => ({[Op.like]: `%${word}%`}))}}]} ,
                attributes: ["id", "name", "address", "rating", "reviews", "category", "pricing", "image"],
                include: [{model: Services, as: "services"}]
            }
        }
        try {
            const salons = await Salon.findAll(whereClause);
            res.status(200).json({
                success: true,
                data: salons
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },

    getSalonById: async (req, res) => {
        const {id} = req.params;
        try {
            const salon = await Salon.findOne({
                where: {id: id},
                include: [
                    {model: Services, as: "services"},
                    {model: WorkingHours, as: "workingHours"}
                ]
            });
            res.status(200).json({
                success: true,
                data: salon
            })
        } catch (error) {
            console.log(error);
            
            res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },

    getSalon: async (req, res) => {
        const userId = req.user.id;
        try {
            const salon = await Salon.findOne({ 
                where: { user_id: userId },
                include: [{model: WorkingHours, as: "workingHours"}]
             });
            if (!salon) {
                return res.status(404).json({
                    success: false,
                    message: "Business information not found."
                });
            }
            return res.status(200).json({
                success: true,
                data: salon
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Internal server error.",
                error: error.message
            });
        }
    },

    getFavoriteSalons: async (req, res) => {
        const user = req.user;
        try {
            const salons = await Salon.findAll({
                where: {is_favorite: true},
                attributes: ["id", "name", "address", "rating", "reviews", "category", "pricing", "image"],
                include: {model: FavoriteSalon, where: {user_id: user.id}, attributes: []}
            });
            res.status(200).json({
                success: true,
                data: salons
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },

    markAsFovoriteSalon: async (req, res) => {
        const user = req.user;
        const id = req.body.salon_id;
        try {
            const salon = await Salon.findByPk(id);
            if (!salon) {
                return res.status(404).json({
                    success: false,
                    message: "Business information not found."
                });
            }
            const favorite = await FavoriteSalon.create({
                user_id: user.id,
                salon_id: salon.id
            });
            res.status(200).json({
                success: true,
                message: "Salon marked as favorite.",
                data: favorite
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },

    removeFovoriteSalon: async (req, res) => {
        const user = req.user;
        const id = req.body.salon_id;
        try {
            const favorite = await FavoriteSalon.destroy({where: { user_id: user.id, salon_id: id }});
            res.status(200).json({
                success: true,
                message: "Salon marked as favorite.",
                data: favorite
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },

    updateSalon: async (req, res) => {
        const userId = req.user.id;
        console.log(req.file);
        
        try {
            const salon = await Salon.findOne({ where: { user_id: userId } });
            if (!salon) {
                return res.status(404).json({
                    success: false,
                    message: "Business information not found."
                });
            }
            const updatedSalon = await Salon.update({...req.body, image: req.file ? req.file.filename: salon.image}, {
                where: { user_id: userId }
            });
            
            return res.status(200).json({
                success: true,
                message: "Business information updated successfully.",
                data: updatedSalon
            });
        } catch (error) {
            
            return res.status(500).json({
                success: false,
                message: "Internal server error.",
                error: error.message
            });
        }
    },

    deleteSalon: async (req, res) => {
        const userId = req.user.id;
        try {
            const salon = await Salon.findOne({ where: { user_id: userId } });
            if (!salon) {
                return res.status(404).json({
                    success: false,
                    message: "Business information not found."
                });
            }
            await Salon.destroy({ where: { user_id: userId } });
            return res.status(200).json({
                success: true,
                message: "Business information deleted successfully."
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Internal server error.",
                error: error.message
            });
        }
    }
};

module.exports = salonController;