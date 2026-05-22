const Note = require("../models/Note.js");
const note = require("../models/Note.js");

const createNote = async (req,res) => {
    try{

        const { title, content } = req.body;

        const note = await Note.create({
            title,
            content,
        });

        res.status(201).json(note);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getNotes = async(req, res) => {
   try{
    const notes = await Note.find().sort({
        createdAt: -1,
    });

    res.status(200).json(notes);
   } catch (error) {

    res.status(500).json({
        message: error.message,
    });

   }
};

const getNoteById = async (req, res) => {
    try{
        const note = await Note.findById(req.params.id);

        if(!note){
            return res.status(404).json({
                message: "Note not found",
            });
        }

        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateNote = async(req, res) => {
    try{

        const {title, content} = req.body;

        const note = await Note.findByIdAndUpdate(
            req.params.id,
            {
                title,
                content,
            },
            {
                returnDocument: "after",
            }
        );

        if(!note){
            return res.status(404).json({
                message: "Note not found",
            });
        }

        res.status(200).json(note);

    } catch(error){
      res.status(500).json({
        message: error.message
      }) 
    }
};

const deleteNote = async (req, res) => {
    try{
        const note = await Note.findByIdAndDelete(
            req.params.id
        );
        if(!note){
            return res.status(404).json({
                message: "Note not found"
            })

        }

        res.status(200).json({
            message: "Note deleted"
        })
    } catch (error){
       res.status(500).json({
        message: error.message
       })
    }
}

module.exports = {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote,
}