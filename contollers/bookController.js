const Book = require('../models/book');

// GET: Lihat semua buku (Public)
exports.getAllBooks = async (req, res) => {
    try {
        const books = await Book.findAll();
        res.json({ success: true, data: books });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// GET: Detail buku (Public)
exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);
        if (!book) return res.status(404).json({ message: "Buku tidak ditemukan" });
        res.json({ success: true, data: book });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST: Tambah Buku (Admin)
exports.createBook = async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json({ success: true, message: "Buku berhasil dibuat", data: book });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// PUT: Update Buku (Admin)
exports.updateBook = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);
        if (!book) return res.status(404).json({ message: "Buku tidak ditemukan" });

        await book.update(req.body);
        res.json({ success: true, message: "Buku berhasil diupdate", data: book });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE: Hapus Buku (Admin)
exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);
        if (!book) return res.status(404).json({ message: "Buku tidak ditemukan" });

        await book.destroy();
        res.json({ success: true, message: "Buku berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};