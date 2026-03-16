const Square = require('../models/square');

// Hiển thị form nhập dữ liệu
exports.showForm = (req, res) => {
    res.render('index', { perimeter: null, area: null });
};

// Tính toán chu vi và diện tích
exports.calculateSquare = async (req, res) => {

    const { sideLength } = req.body;

    const perimeter = 4 * sideLength;
    const area = sideLength * sideLength;

    // Lưu vào MongoDB
    const square = new Square({
        sideLength,
        perimeter,
        area
    });

    await square.save();

    res.render('index', { perimeter, area });
};