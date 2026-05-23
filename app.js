const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");
const multer = require("multer");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));


// MULTER CONFIGURATION

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "public/uploads");

    },

    filename: (req, file, cb) => {

        cb(null, Date.now() + path.extname(file.originalname));

    }

});

const upload = multer({ storage });


// POSTS

let posts = [

    {
        id: uuidv4(),

        username: "viratKohli",

        image: "/uploads/virat.jpg",

        content: "If someone does something wrong to me, especially on the field, it is not in my nature to simply accept it and let it go."
    },

    {
        id: uuidv4(),

        username: "msDhoni",

        image: "/uploads/dhoni.jpg",

        content: "Do not think about the result. It creates pressure. Enjoy every moment with a smile and give your best."
    },

    {
        id: uuidv4(),

        username: "rohithSharma",

        image: "/uploads/rohith.jpg",

        content: "People will always want to listen to what they want to listen to, whether you score a hundred or a duck."
    },

    {
        id: uuidv4(),

        username: "Striver",

        image: "/uploads/striver.jpeg",

        content: "Work hard, become great, and achieve what you truly deserve."
    }

];


// GET ALL POSTS

app.get("/posts", (req, res) => {

    res.render("app.ejs", { posts });

});


// NEW POST PAGE

app.get("/posts/new", (req, res) => {

    res.render("new.ejs");

});


// CREATE POST

app.post("/posts", upload.single("imageFile"), (req, res) => {

    let { username, content, imageUrl } = req.body;

    let image;

    if (req.file) {

        image = "/uploads/" + req.file.filename;

    } else {

        image = imageUrl;

    }

    posts.push({

        id: uuidv4(),
        username,
        content,
        image

    });

    res.redirect("/posts");

});


// SHOW DETAILS

app.get("/posts/:id", (req, res) => {

    let { id } = req.params;

    let post = posts.find((p) => p.id == id);

    res.render("show.ejs", { post });

});


// EDIT PAGE

app.get("/posts/:id/edit", (req, res) => {

    let { id } = req.params;

    let post = posts.find((p) => p.id == id);

    res.render("edit.ejs", { post });

});


// UPDATE
app.patch("/posts/:id", upload.single("imageFile"), (req, res) => {

    let { id } = req.params;

    let post = posts.find((p) => p.id == id);

    let { content, imageUrl } = req.body;

    // UPDATE CONTENT

    post.content = content;

    // IF USER UPLOADS IMAGE FROM COMPUTER

    if (req.file) {

        post.image = "/uploads/" + req.file.filename;

    }

    // IF USER PASTES IMAGE URL

    else if (imageUrl && imageUrl.trim() !== "") {

        post.image = imageUrl.trim();

    }

    res.redirect("/posts");

});


// DELETE

app.delete("/posts/:id", (req, res) => {

    let { id } = req.params;

    posts = posts.filter((p) => p.id != id);

    res.redirect("/posts");

});

app.listen(port, () => {

    console.log(`Listening on port ${port}`);

});