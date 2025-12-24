const express = require('express');
const router = express.Router();
const {getContacts,
    createContact,
    updateContact,
    getContact,
    deleteContact
} = require("../controllers/contactControllers");
const validateContact = require("../middlewares/validateTokenHandler");
router.use(validateContact); // we make it global middleware(now every routes must have auth token ) to check if they entered a valid token
// now in headers we have to send the auth token otherwise it will not allow us  to send the data 

router.route("/").get(getContacts).post(createContact);

router.route("/:id").get(getContact).put(updateContact).delete(deleteContact);


// using router means It is a fully functional middleware + routing pipeline,
// making sub server and use when needed in the main file to keep it clean and scalable 


module.exports = router; 

// any http method done on router in this file will run if imported 
// we have exported and anyone who will use require(path location) will be able to use it  