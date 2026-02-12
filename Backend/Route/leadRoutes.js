const express = require('express')
const route = express.Router()

const { createLead, getAllDetails, getSingleDetail } = require('../Controller/leadController')

route.post('/', createLead)
route.get('/', getAllDetails)
route.get('/:id', getSingleDetail)

module.exports = route