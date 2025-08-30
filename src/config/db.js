import mongoose from 'mongoose';

export async function connectToDatabase() {
	const mongoUri =  `mongodb+srv://demouserrx2255:fyw81cbb2TiV7Lpp@ecom.sye6iko.mongodb.net/`
	// const mongoUri = process.env.PORT
	console.log("mongoUri: ", mongoUri);
	if (!mongoUri) {
		throw new Error('MONGO_URI is not defined in environment');
	}
	mongoose.set('strictQuery', true);
	await mongoose.connect(mongoUri, {
		serverSelectionTimeoutMS: 10000,
	});
	console.log('MongoDB connected');
} 