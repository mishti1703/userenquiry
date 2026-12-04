const enquirymodel = require("../../models/enquiry.model");

let enquiryinsert = async (req, res) => {
  let { name, email, phone, message } = req.body;

  try {
    let enquiry = new enquirymodel({
      name,
      email,
      phone,
      message,
    });

    await enquiry.save();

    res.send("Data saved");
  } catch (error) {
    console.log(error);
    res.status(500).send("Error saving data");
  }
};
let enquiryList = async (req, res) => {
  let enquiry = await enquirymodel.find();
  res.send({ status: 1, enquiryList: enquiry });
};

let enquiryDelete = async (req, res) => {
  let enid = req.params.id;
  let enquiry = await enquirymodel.deleteOne({ _id: enid });
  res.send({ status: 1, message: "Enquiry deleted sucessfully", enquiry });
};
let editRow = async (req, res) => {
  let enid = req.params.id;
  let enquiry = await enquirymodel.findOne({ _id: enid });
  res.send({ status: 1, message: "Enquiry edited sucessfully", enquiry });
};
let updaterow = async (req, res) => {
  let upid = req.params.id;
  let { name, email, phone, message } = req.body;
  let updateobj = {
    name,
    email,
    phone,
    message,
  };
  let updateresult = await enquirymodel.updateOne({ _id: upid }, updateobj);
  res.send({ status: 1, message: "Enquiry updated sucessfully", updateresult });
};

module.exports = { enquiryinsert, enquiryList, enquiryDelete, editRow, updaterow };
