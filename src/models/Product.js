import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
	{
		name: { type: String, required: true },
		description: { type: String },
		price: { type: Number, required: true, min: 0 },
		category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
		images: [{ type: String }],
		stock: { type: Number, default: 0 },
	},
	{ timestamps: true }
);

productSchema.index({ name: 'text', description: 'text' });

export default mongoose.model('Product', productSchema); 