import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from './models/Admin.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected...');

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: 'admin@eliteschool.edu' });
    if (existingAdmin) {
      console.log('Admin already exists: admin@eliteschool.edu');
      process.exit(0);
    }

    // Create default admin
    const admin = await Admin.create({
      name: 'School Admin',
      email: 'admin@eliteschool.edu',
      password: 'admin123',
    });

    console.log('✅ Admin created successfully!');
    console.log(`   Email   : ${admin.email}`);
    console.log(`   Password: admin123`);
    console.log('\n⚠️  Please change the password after first login.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedAdmin();
