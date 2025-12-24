const asyncHandler = require('express-async-handler');//no need to write try catch block - big Relief
const Contact  = require('../models/contactModel');


//@desc Get all contacts 
//@routes GET /api/contacts
//@access public

const getContacts = asyncHandler(async (req,res)=>{
    const contact  =  await Contact.find({user_id : req.user.id}); // here userd_id = req.user.id which we have to search 
    res.status(200).json(contact)
});

//@desc Create New contacts 
//@routes POST /api/contacts
//@access public

const createContact = asyncHandler(async (req,res)=>{
    console.log(`the created body is`,req.body); 
    const {name,email,phone} = req.body; 
    if(!name || !email || !phone){ // if any field is empty throw error
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    //otherwise
    const contact = await Contact.create({
        name,
        email,
        phone,
        user_id: req.user.id, // only to authenticate and that is done by middleware 
    });
    res.status(201).json(contact); // sending the contact that we created (we know that all three fields are their)
});

//@desc update New contacts 
//@routes PUT /api/contacts
//@access public

const updateContact = asyncHandler(async (req,res)=>{
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("No contacts found with that id ");
    }
    if(contact.user.id.toString() !== req.user.id){
        res.status(403);
        throw new Error("You dont have the access to update other user contacts ")
    }
    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.status(200).json(updatedContact);
});

//@desc Get contact 
//@routes GET /api/contacts/:id
//@access public

const getContact = asyncHandler(async (req,res)=>{
        const contact  =  await Contact.findById(req.params.id);
        if(!contact){
            res.status(404);
            throw new Error("contact not found");
        }
    res.status(200).json(contact);
});

//@desc Delete contact 
//@routes DELETE /api/contacts/:id
//@access public

const deleteContact = asyncHandler(async (req,res)=>{
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.send(404);
        throw new Error(" No contact found for the id ");
    }
    // check for authorization for the other contacts
    if(contact.user.id.toString() !== req.user.id){
        res.status(403);
        throw new Error("You dont have the access to update other user contacts ")
    }
    await Contact.findByIdAndDelete({_id:req.params.id});
    res.status(200).json({message:` deleted - ${req.params.id}`})
});

module.exports ={getContacts,createContact,updateContact,getContact,deleteContact}