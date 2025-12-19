const joi = require("joi");

//URL params vaildation
exports.userIdParamSchema = joi.object({
    userId: joi.number().integer().positive().required()
});

//Query params vaildation
exports.searchQuerySchema = joi.object({
    name: joi.string().min(3).required(),
    age: joi.number().integer().min(18).optional()
});