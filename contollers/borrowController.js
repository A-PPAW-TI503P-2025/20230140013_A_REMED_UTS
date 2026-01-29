const Book = require('../models/book');
const BorrowLog = require('../models/borrowLog');

exports.borrowBook = async (req, res) => {
    try {
        const { bookId, latitude, longitude } = req.body;
        const userId = req.headers['x-user-id']; // Ambil ID dari Header

        if (!userId) {
            return res.status(400).json({ message: "Header 'x-user-id' diperlukan" });
        }

        // 1. Cek ketersediaan buku
        const book = await Book.findByPk(bookId);
        
        if (!book) {
            return res.status(404).json({ message: "Buku tidak ditemukan" });
        }
        
        if (book.stock <= 0) {
            return res.status(400).json({ message: "Stok buku habis" });
        }

        // 2. Kurangi stok buku
        book.stock -= 1;
        await book.save();

        // 3. Catat Log Peminjaman & Lokasi
        const log = await BorrowLog.create({
            userId,
            bookId,
            latitude,
            longitude
        });

        res.status(201).json({
            success: true,
            message: "Peminjaman berhasil dicatat",
            data: {
                bookTitle: book.title,
                location: { lat: latitude, long: longitude },
                borrowTime: log.borrowDate
            }
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};