import mongoose from 'mongoose';

export const ConnectDb = async () => {
  const uri = 'mongodb+srv://elia:elia123456@cluster0.ajxtok9.mongodb.net/';
  mongoose.set('bufferCommands', false);
  await mongoose.connect(uri, { dbName: 'blog' });
  console.log('Connected to DB:', mongoose.connection.name);
};
