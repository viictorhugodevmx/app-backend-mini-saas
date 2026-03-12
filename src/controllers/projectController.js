const Project = require("../models/Project");

const createProject = async (req, res) => {
  try {

    const { name, description } = req.body;

    const project = await Project.create({
      name,
      description,
      owner: req.user._id
    });

    res.status(201).json(project);

  } catch (error) {

    res.status(500).json({
      message: "Error creando proyecto"
    });

  }
};

const getProjects = async (req, res) => {

  const projects = await Project.find({
    owner: req.user._id
  });

  res.json(projects);

};

module.exports = {
  createProject,
  getProjects
};