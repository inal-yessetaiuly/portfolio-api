const profileModel = require("../models/profileModel");

function getAllProfiles(req, res) {
  const profiles = profileModel.getAllProfiles();
  res.json(profiles);
}

function getProfileById(req, res, next) {
  const id = Number(req.params.id);
  const profile = profileModel.getProfileById(id);

  if (!profile) {
    const error = new Error("Profile not found");
error.status = 404;
return next(error);
  }

  res.json(profile);
}

function createProfile(req, res) {
  const profile = profileModel.createProfile(req.body);

  res.status(201).json(profile);
}

function updateProfile(req, res, next) {
  const id = Number(req.params.id);
  const profile = profileModel.updateProfile(id, req.body);

  if (!profile) {
    const error = new Error("Profile not found");
error.status = 404;
return next(error);
  }

  res.json(profile);
}

function deleteProfile(req, res, next) {
  const id = Number(req.params.id);

  if (!profileModel.deleteProfile(id)) {
    const error = new Error("Profile not found");
error.status = 404;
return next(error);
  }

  res.json({ message: "Profile deleted successfully" });
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};