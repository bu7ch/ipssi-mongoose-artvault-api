import mongoose from 'mongoose';
import chalk from 'chalk';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(chalk.green(`✅ MongoDB connecté à ${conn.connection.host}`));
  } catch (error) {
    console.error(chalk.red(`❌ Erreur MongoDB : ${error.message}`));
    process.exit(1);
  }
};

export default connectDB;
