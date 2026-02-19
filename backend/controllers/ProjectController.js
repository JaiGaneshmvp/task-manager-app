const Project = require("../models/Project");

exports.getProjects = async (req, res) => {
    const projects = await Project.find({ owner: req.user });
    res.json(projects);
};

exports.createProject = async (req, res) => {
    const project = await Project.create({
        title: req.body.title,
        owner: req.user,
    });
    res.json(project);
};
