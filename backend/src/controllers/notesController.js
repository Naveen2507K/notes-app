import Note from "../models/Note.js";

export async function getAllNotes(_, res){
    try {
        const notes = await Note.find().sort({createdAt: -1}); // orders the notes from the latest. 
                                                                // Default is 1 => shows the first created note first
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in get All Notes controller", error);
        res.status(500).json({message: "Intrenal server error"})
    }
}

export async function getSpecificNote(req, res){
    try {
        const note = await Note.findById(req.params.id);
        if(!note) return res.status(404).json({message: "Note does not exist!!"});

        res.status(200).json(note);
    }catch (error) {
        console.error("Error in get Specific Note controller", error);
        res.status(500).json({message: "Internal server error"});
    }
}

export async function createANote(req, res){
    try {
        const {title, content} = req.body;
        const note = new Note({title: title, content: content});

        const savedNote = await note.save();
        res.status(201).json(savedNote);
    } catch (error) {
        console.error("Error in create A Note controller", error);
        res.status(500).json({message: "Intrenal server error"})
    }
}

export async function updateNote(req, res){
    try {
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content},
            {new: true}
        );
        if(!updatedNote) return res.status(404).json({message: "Note not found!!"});

        res.status(200).json(updatedNote);
    } catch (error){
        console.error("Error in update Note controller", error);
        res.status(500).json({message: "Intrenal server error"});
    }
}

export async function deleteNote(req, res){
    try {
        const note = await Note.findByIdAndDelete(req.params.id);
        if(!note) return res.status(404).json({message: "Note not found!!"});

        res.status(200).json({message: "Notes deleted sucessfully"});
    } catch (error) {
        console.error("Error in delete Note controller", error);
        res.status(500).json({message: "Intrenal server error"});
    }
}