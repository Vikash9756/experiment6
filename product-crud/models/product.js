const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        default: "General"
    },
    inStock: {
        type: Boolean,
        default: true
    }
});

// custom method
productSchema.methods.getDetails = function() {
    return `${this.name} costs ₹${this.price}`;
};

module.exports = mongoose.model('Product', productSchema);