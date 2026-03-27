const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
    {
    BookName:{
        type:String,
        required:true,
    },
    BookTitle:{
        type:String,
        required:true,
    },
    Author:{
        type:String,
        required:true,
    },
    SellingPrice:{
        type:String,
        required:true,
    },
    _PublishDate: {
        type: String,
    },
    get PublishDate() {
        return this._PublishDate;
    },
    set PublishDate(value) {
        this._PublishDate = value;
    },
},
{timestamps:true}
)

const Book = mongoose.model("books",bookSchema);

module.exports={Book};