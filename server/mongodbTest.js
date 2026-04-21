/**
 * MongoDB Connection Test
 * This file verifies MongoDB Atlas connection and basic operations
 * Run with: node mongodbTest.js
 */

import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ Error: MONGODB_URI not found in .env file');
  process.exit(1);
}

console.log('🔍 Connection String Details:');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
// Extract and display connection details (without password)
const uriMatch = MONGODB_URI.match(/mongodb\+srv:\/\/([^:]+):([^@]+)@([^/]+)\//);
if (uriMatch) {
  console.log(`✓ Username: ${uriMatch[1]}`);
  console.log(`✓ Host: ${uriMatch[3]}`);
  console.log('✓ Password: ••••••••••');
} else {
  console.log('⚠️  Could not parse connection string format');
}
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

async function testMongoDB() {
  try {
    console.log('📡 Connecting to MongoDB Atlas...');
    
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB connected successfully!');
    
    // Get database info
    const db = mongoose.connection.db;
    const admin = db.admin();
    const status = await admin.ping();
    
    console.log('✅ Database ping successful:', status);
    
    // Create a test collection and insert sample data
    const testCollection = db.collection('test_connection');
    
    const testData = [
      {
        name: 'Test Event 1',
        date: new Date('2026-05-01'),
        venue: 'London',
        createdAt: new Date()
      },
      {
        name: 'Test Event 2',
        date: new Date('2026-06-15'),
        venue: 'Manchester',
        createdAt: new Date()
      }
    ];
    
    console.log('\n📝 Inserting test documents...');
    const insertResult = await testCollection.insertMany(testData);
    console.log(`✅ Inserted ${insertResult.insertedCount} documents`);
    
    // Read back the data
    console.log('\n📖 Reading test documents...');
    const documents = await testCollection.find({}).toArray();
    console.log(`✅ Found ${documents.length} documents:`);
    documents.forEach((doc, i) => {
      console.log(`   ${i + 1}. ${doc.name} - ${doc.venue}`);
    });
    
    // Clean up test data
    console.log('\n🧹 Cleaning up test data...');
    await testCollection.deleteMany({});
    console.log('✅ Test collection cleared');
    
    console.log('\n🎉 MongoDB connection test completed successfully!');
    console.log('You can now start your application with: npm run dev');
    
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.error('\n📋 Troubleshooting steps:');
    console.error('1. Verify your MongoDB Atlas credentials are correct');
    console.error('2. Check that special characters in password are URL-encoded');
    console.error('3. Ensure your IP is whitelisted in MongoDB Atlas security settings');
    console.error('4. Test connection string format: mongodb+srv://user:pass@host/');
    console.error('\n💡 Get connection string from MongoDB Atlas:');
    console.error('   • Dashboard → Clusters → Connect → Connect your application');
    console.error('   • Copy the connection string and update MONGODB_URI in .env');
    process.exit(1);
  } finally {
    // Close the connection
    await mongoose.disconnect();
    console.log('✅ MongoDB connection closed');
  }
}

// Run the test
testMongoDB();
