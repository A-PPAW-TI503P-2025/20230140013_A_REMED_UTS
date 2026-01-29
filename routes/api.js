const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const borrowController = require('../controllers/borrowController');
const authorize = require('../middlewares/authMiddleware');

// --- PUBLIC ROUTES ---
router.get('/books', bookController.getAllBooks);
router.get('/books/:id', bookController.getBookById);

// --- ADMIN ROUTES (Header: x-user-role: admin) ---
router.post('/books', authorize('admin'), bookController.createBook);
router.put('/books/:id', authorize('admin'), bookController.updateBook);
router.delete('/books/:id', authorize('admin'), bookController.deleteBook);

// --- USER ROUTES (Header: x-user-role: user) ---
router.post('/borrow', authorize('user'), borrowController.borrowBook);

module.exports = router;