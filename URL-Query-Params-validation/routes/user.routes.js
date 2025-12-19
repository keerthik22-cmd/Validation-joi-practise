const express = require("express");
const validate = require("../middleware/validate.middleware");

const {
    userIdParamSchema,
    searchQuerySchema
} = require("../vaildators/user.validator");
const {
    getUserById,
    searchUsers
} = require("../controllers/user.controller");

const router = express.Router();

//URL parameter vaildation
router.get(
    '/users/:userId',
    validate(userIdParamSchema, 'params'),
    getUserById
);

//Query parameter vaildation
router.get(
    "/search",
    validate(searchQuerySchema, "query"),
    searchUsers
);

module.exports = router;