const router = require("express").Router();
const auth = require("../middleware/auth");
const {
    getProjects,
    createProject,
} = require("../controllers/projectController");

router.get("/", auth, getProjects);
router.post("/", auth, createProject);

module.exports = router;
