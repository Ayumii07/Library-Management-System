const Book = require("../models/Book");

// Create Book
const createBook = async (req, res) => {
    try {
        const book = await Book.create(req.body);

        res.status(201).json({
            message: "Book Created Successfully",
            data: book
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

// Get All Books
const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json({
            total: books.length,
            data: books
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

// Get Book By ID
const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        res.status(200).json(book);

    } catch (error) {
        res.status(500).json(error);
    }
};

// Update Book
const updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Book Updated Successfully",
            data: book
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

// Delete Book
const deleteBook = async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Book Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json(error);
    }
};

module.exports = {
    createBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook
};