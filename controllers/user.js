const User = require("../models/user");

async function handleGetAllUsers(req, res) {
  const allDBUsers = await User.find({});
  return res.json(allDBUsers);
}

async function handleCreateNewUser(req, res) {
  const body = req.body;
  const resutlt = await User.create({
    userName: body.name,
    email: body.email,
  });
  console.log(body);
  return res.json({ status: "Post Done" });
}

async function handleGetUserById(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "user not found" });
  return res.json(user);
}

async function handleUpdateUserById(req, res) {
  const body = req.body;
  await User.findByIdAndUpdate(req.params.id, {
    userName: body.name,
    email: body.email,
  });
  return res.json({ status: "Updated" });
}
async function handleDeleteUserById(req, res) {
  await User.findByIdAndDelete(req.params.id);
  return res.json({ status: "deleted" });
}

module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handleCreateNewUser,
  handleDeleteUserById,
  handleUpdateUserById,
};
