import dotenv from 'dotenv';
import { connectDB } from '../config/database.js';
import User from '../models/User.js';
import Event from '../models/Event.js';
import TicketType from '../models/TicketType.js';
import SiteContent from '../models/SiteContent.js';
import Affiliate from '../models/Affiliate.js';

dotenv.config();

const seed = async () => {
  try {
    await connectDB();
    console.log('🌱 Starting database seed...');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Event.deleteMany({}),
      TicketType.deleteMany({}),
      SiteContent.deleteMany({}),
      Affiliate.deleteMany({}),
    ]);
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: process.env.ADMIN_EMAIL || 'admin@afrovista.uk',
      password: process.env.ADMIN_PASSWORD || 'Admin123!',
      role: 'Admin',
    });
    console.log('👤 Admin user created');

    // Create sample user
    const user = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'Password123!',
      role: 'User',
    });
    console.log('👥 Sample user created');

    // Create affiliate
    const affiliate = await Affiliate.create({
      userId: user._id,
      referralCode: 'JOHN123',
      commission: 0.1,
    });
    console.log('🤝 Affiliate created');

    // Create events
    const eventDate = new Date();
    eventDate.setDate(eventDate.getDate() + 30);
    
    const event1 = await Event.create({
      title: 'AfroVista Night 2024',
      description: 'Experience the ultimate celebration of African culture and music.',
      date: eventDate,
      venue: 'The O2 Arena, London',
      bannerImage: 'https://via.placeholder.com/1200x600?text=AfroVista+Night',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      countdownDate: new Date(),
      highlights: [
        {
          image: 'https://via.placeholder.com/400x300?text=Highlight+1',
          caption: 'Live Music Performance',
        },
        {
          image: 'https://via.placeholder.com/400x300?text=Highlight+2',
          caption: 'DJ Battle',
        },
      ],
      faqs: [
        {
          question: 'What time does the event start?',
          answer: 'The event starts at 7 PM and runs until 2 AM',
        },
        {
          question: 'Is there parking available?',
          answer: 'Yes, parking is available at the venue for £10',
        },
      ],
      sponsors: [
        {
          name: 'AfroBeats Records',
          logo: 'https://via.placeholder.com/150x100?text=AfroBeats',
          url: 'https://afrobeats.com',
          tier: 'Gold',
        },
      ],
    });
    console.log('📅 Event 1 created');

    // Create ticket types
    const vip = await TicketType.create({
      eventId: event1._id,
      name: 'VIP Package',
      description: 'Premium access with front row seating',
      price: 150,
      totalQty: 100,
      soldQty: 0,
    });

    const general = await TicketType.create({
      eventId: event1._id,
      name: 'General Admission',
      description: 'Standard event access',
      price: 75,
      totalQty: 500,
      soldQty: 0,
    });

    const earlyBird = await TicketType.create({
      eventId: event1._id,
      name: 'Early Bird',
      description: 'Limited time discount',
      price: 50,
      totalQty: 50,
      soldQty: 0,
    });
    console.log('🎫 Ticket types created');

    // Create CMS content
    await SiteContent.create({
      section: 'hero',
      content: {
        title: 'AfroVistaUK',
        subtitle: 'Experience the Best of African Culture',
        backgroundImage: 'https://via.placeholder.com/1200x600?text=Hero+Background',
      },
    });

    await SiteContent.create({
      section: 'about',
      content: {
        text: 'AfroVistaUK is the premier platform for experiencing African culture, music, and entertainment. We bring together the best talent from across the African continent to deliver unforgettable events.',
      },
    });

    await SiteContent.create({
      section: 'experience',
      content: {
        text: 'Join us for an immersive experience celebrating African heritage with world-class performances, artisans, and food vendors.',
        images: ['https://via.placeholder.com/400x300?text=Experience+1'],
      },
    });

    await SiteContent.create({
      section: 'highlights',
      content: {
        items: [
          { title: 'Live Music', image: 'https://via.placeholder.com/300x300?text=Music' },
          { title: 'Art Exhibition', image: 'https://via.placeholder.com/300x300?text=Art' },
          { title: 'Food Festival', image: 'https://via.placeholder.com/300x300?text=Food' },
        ],
      },
    });

    await SiteContent.create({
      section: 'sponsors',
      content: {
        gold: [
          { name: 'AfroBeats Records', logo: 'https://via.placeholder.com/150x100' },
        ],
        silver: [
          { name: 'African Airways', logo: 'https://via.placeholder.com/150x100' },
        ],
        bronze: [
          { name: 'Local Restaurant', logo: 'https://via.placeholder.com/150x100' },
        ],
      },
    });

    await SiteContent.create({
      section: 'gallery',
      content: {
        images: [
          'https://via.placeholder.com/400x400?text=Gallery+1',
          'https://via.placeholder.com/400x400?text=Gallery+2',
          'https://via.placeholder.com/400x400?text=Gallery+3',
          'https://via.placeholder.com/400x400?text=Gallery+4',
        ],
      },
    });

    await SiteContent.create({
      section: 'faq',
      content: {
        questions: [
          {
            question: 'How do I book tickets?',
            answer: 'Navigate to the Packages page and select your preferred ticket type and quantity.',
          },
          {
            question: 'What payment methods do you accept?',
            answer: 'We accept PayPal, credit cards, and instalment plans.',
          },
        ],
      },
    });
    console.log('📝 CMS content created');

    console.log('\n✅ Database seeding completed successfully!\n');
    console.log('📋 Created:');
    console.log('   ✓ 1 Admin user');
    console.log('   ✓ 1 Sample user');
    console.log('   ✓ 1 Affiliate account');
    console.log('   ✓ 1 Event with 3 ticket types');
    console.log('   ✓ 7 CMS content sections\n');
    console.log('🔑 Default Login:');
    console.log('   Email: admin@afrovista.uk');
    console.log('   Password: Admin123!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seed();
