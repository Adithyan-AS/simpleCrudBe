const noteModel = require("../model/noteModel");


exports.addNote = async (req, res) => {
  try {
    
    const {
     Title,
     note,
    } = req.body;

    if (!Title || !note || !category) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const newNote = new noteModel({
     Title,
     Note,
     category
    });

    await newNote.save();

    res.status(201).json(newNote);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong in the server",
    });
  }
};
exports.getAllNotes = async (req, res) => {
  try {
    const searchkey = req.query.searchkey;

    let query = {};

    
    if (searchkey) {
      query = {
       Title: {
          $regex: searchkey,
          $options: "i", 
        },
      };
    }

    const allNote = await noteModel.find(query);

    res.status(200).json(allNote);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong in the server",
    });
  }
};

exports.updateNote = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedData = req.body;

    const updatedNote = await noteModel.findByIdAndUpdate(
      id,
      updatedData,
      { new: true }
    );

    res.status(200).json(updatedNote);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error updating note" });
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    await noteModel.findByIdAndDelete(id);

    res.status(200).json({ message: "note deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error deleting note" });
  }
};