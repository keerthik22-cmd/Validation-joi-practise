exports.getUserById = (req, res) => {
    res.json({
        message: "URL parameter validated sucessfully",
        userId: req.params.userId
    });
};

exports.searchUsers = (req, res) => {
    res.json({
        message: "Query parameter vaildated sucessfully",
        query: req.query
    });
};