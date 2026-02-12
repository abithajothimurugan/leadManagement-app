const lead = require('../Model/leadModel')
const axios = require("axios")


const createLead = async (req, res) => {
    try {
        const newLead = new lead(req.body)
        const savedLead = await newLead.save()

        return res.status(200).json({ message: "Created Successfully", savedLead })
    } catch (error) {
        console.log(error);
        console.log(error.name);
        console.log(error.error);

        if (error.name === "ValidationError") {
            let myerr = {}

            for (let key in error.errors) {
                myerr[key] = error.errors[key].message
            }
            return res.json({ error: myerr })
        }

        return res.status(500).json({ message: "Internet Server Error" })
    }
}

const getAllDetails = async (req, res) => {
    try {
        const getAll = await lead.find()
        return res.json({ data: getAll, count: getAll.length })
    } catch (error) {
        return res.status(500).json({ message: "Internet Server Error" })

    }
}

const getSingleDetail = async (req, res) => {
    try {

        const { id } = req.params
        const leadDetail = await lead.findById(id)
        return res.json({ data: leadDetail })
    } catch (error) {
        return res.status(500).json({ message: "Internet Server Error" })

    }
}

module.exports = { createLead, getAllDetails, getSingleDetail }