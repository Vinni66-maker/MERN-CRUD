const { Book } = require("../model/book.model")

const handleBookStoreController = async (req, res) => {
    try {
        const body = req.body;

        if (!body.BookName ||
            !body.BookTitle ||
            !body.Author ||
            !body.SellingPrice
        ) {
            return res
                .status(400)
                .json({ Message: "All Field's are Required", Success: false });
        }

        const bookAdd = await Book.insertOne(body);

        if (bookAdd) {
            return res
                .status(201)
                .json({
                    Message: "Data created Successfully", Success: true, Id: bookAdd?._id,

                });
        }

        console.log("bookAdd", bookAdd);

    } catch (error) {
        return res
            .status(500)
            .json({ Message: error.Message, Success: false });
    }
};

const handleBookListController = async (req, res) => {
    try {
        const booklist = await Book.find({});
        return res
            .status(200)
            .json({
                Message: "All books fetched successfully",
                Success: true,
                Totalcount: booklist.lenght,
                BookList: booklist
            });
    } catch (error) {
        return res
            .status(400)
            .json({ Message: error.message, Success: false });

    }
};

const handleBookDeleteController = async (req, res) => {
    const body = req.body
    try {
        const deleted = await Book.deleteOne({ _id: body.Id })

        if (deleted.acknowledged) {
            return res.json({
                Message: "Book Deleted successfully",
                Success: true,

            });
        }
    } catch (error) {
        return res
            .status(400)
            .json({ Message: error.message, Success: false });

    }
};

const handleBookUpdateController = async (req, res) => {
    try {
        const body = req.body;

        const updating = await Book.updateOne({ _id: body?._id }, { $set: body });
        console.log(updating);


        if (updating?.acknowledged) {
            return res.json({
                Message: "Book Updated Successfully !",
                Success: true,
            });
        }
    } catch (error) {
        return res
            .status(400)
            .json({ Message: error.message, Success: false });
    }
};
module.exports = {
    handleBookStoreController,
    handleBookListController,
    handleBookDeleteController,
    handleBookUpdateController
};