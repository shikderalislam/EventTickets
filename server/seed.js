import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

dotenv.config();

// Import Models
import User from './models/User.js';
import Event from './models/Event.js';
import TicketType from './models/TicketType.js';
import SiteContent from './models/SiteContent.js';

const MONGODB_URI = process.env.MONGODB_URI;

async function seed() {
  try {
    console.log('🌱 Starting database seed...');
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB Connected');

    // Clear existing data
    await User.deleteMany({});
    await Event.deleteMany({});
    await TicketType.deleteMany({});
    await SiteContent.deleteMany({});

    // 1. Create Admin User
    const hashedPassword = await bcryptjs.hash('Admin123!', 10);
    const adminUser = await User.create({
      email: 'admin@afrovista.uk',
      password: hashedPassword,
      role: 'Admin',
    });
    console.log('✅ Admin user created');

    // 2. Create Main Event - Afro Vista Nigeria
    const event = await Event.create({
      title: 'AFRO VISTA EXPERIENCE NIGERIA CHAPTER',
      description: 'Come for the culture. Stay for the crown. A premium 7-night cultural and entertainment journey built for international travellers.',
      date: new Date('2026-11-04'),
      countdownDate: new Date('2026-11-04'),
      venue: 'Nigeria',
      location: 'Lagos & Beyond',
      bannerImage: 'https://via.placeholder.com/1200x600?text=Afro+Vista+Nigeria+2026',
      highlights: [
        'High-energy entertainment from international DJs',
        'Cultural immersion and heritage tours',
        'Luxury leisure experiences',
        'Global networking with creatives, founders, and professionals',
        'A community of stylish, open-minded travellers',
      ],
      faqs: [
        {
          question: 'What is Afro Vista Experience?',
          answer: 'Afro Vista Experience is a premium 7-night cultural and entertainment journey for international travellers who want to explore Nigeria in style, safety, and good company.',
        },
        {
          question: 'How long is the experience?',
          answer: '7 unforgettable nights of culture, music, luxury, and connection.',
        },
        {
          question: 'Who should attend?',
          answer: 'Professionals, creatives, founders, influencers, and diaspora from the UK, USA, Caribbean, Europe, Asia and Africa.',
        },
        {
          question: 'What is included?',
          answer: 'Accommodation, guided cultural tours, nightlife experiences, networking events, and premium entertainment.',
        },
        {
          question: 'What are the payment options?',
          answer: 'Full payment or flexible instalment plans available.',
        },
      ],
      sponsors: [
        { name: 'Air Peace Airline', tier: 'Gold' },
        { name: 'Radiant Glow Botanical', tier: 'Silver' },
        { name: 'Simple Rooms Rental', tier: 'Silver' },
        { name: 'Biodeb Consulting UK', tier: 'Silver' },
        { name: 'Taremtec', tier: 'Bronze' },
        { name: 'BCP Logo', tier: 'Bronze' },
        { name: 'Verisure', tier: 'Bronze' },
        { name: 'ER', tier: 'Bronze' },
      ],
    });

    console.log('✅ Event created');

    // 3. Create Ticket Types
    const ticketTypes = await TicketType.create([
      {
        eventId: event._id,
        name: 'Standard Pass',
        description: '7 nights with basic accommodation and core experiences',
        price: 395,
        totalQty: 100,
        soldQty: 0,
        isActive: true,
      },
      {
        eventId: event._id,
        name: 'Premium Pass',
        description: '7 nights with luxury accommodation and VIP access to all events',
        price: 695,
        totalQty: 50,
        soldQty: 0,
        isActive: true,
      },
      {
        eventId: event._id,
        name: 'Platinum Pass',
        description: '7 nights with 5-star accommodation, private transfers, and exclusive experiences',
        price: 995,
        totalQty: 20,
        soldQty: 0,
        isActive: true,
      },
    ]);

    console.log('✅ Ticket types created');

    // 4. Create CMS Content
    const cmsContent = await SiteContent.create([
      {
        section: 'hero',
        content: {
          title: 'AFRO VISTA EXPERIENCE NIGERIA CHAPTER',
          subtitle: 'Come for the culture. Stay for the crown.',
          description: 'A premium 7-night cultural and entertainment journey built for international travellers who want to explore Nigeria in style, safety, and good company.',
          startDate: '04 November 2026',
          endDate: '11 November 2026',
          location: 'Nigeria',
          tagline: 'This is not a tour. This is a curated Afro-luxury experience.',
        },
      },
      {
        section: 'about',
        content: {
          title: 'ABOUT AFRO VISTA – THE ORGANISERS',
          story: 'Afro Vista Experience did not appear overnight. It is the result of over two decades of hands-on experience in music, nightlife, and entertainment, built in the UK and expanded across Europe and Africa.',
          mission: 'To create premium cultural experiences that celebrate African heritage and connect global communities.',
          vision: 'To be the leading platform for authentic, luxury Afro-cultural experiences.',
          team: [
            { name: 'Founder 1', role: 'Music & Entertainment Director' },
            { name: 'Founder 2', role: 'Event Experience Curator' },
            { name: 'Founder 3', role: 'Community & Partnership Lead' },
          ],
        },
      },
      {
        section: 'experience',
        content: {
          title: 'WHY AFRO VISTA?',
          description: 'Because you deserve more than a basic holiday. Afro Vista Experience – Nigeria Chapter is a premium 7-night cultural and entertainment journey.',
          benefits: [
            'High-energy entertainment from international DJs',
            'Cultural immersion and heritage tours',
            'Luxury leisure experiences',
            'Global networking with creatives, founders, and professionals',
            'A community of stylish, open-minded travellers',
          ],
          highlights: [
            { name: 'Wazobia', description: 'Multi-sensory cultural hub' },
            { name: 'Ibile', description: 'Music and contemporary art space' },
            { name: 'Badagry', description: 'Historical heritage experiences' },
            { name: 'Eko', description: 'Premium nightlife and dining' },
          ],
        },
      },
      {
        section: 'highlights',
        content: {
          title: 'EVENT HIGHLIGHTS',
          areas: [
            { name: 'Wazobia', icon: '🎭' },
            { name: 'Ibile', icon: '🎵' },
            { name: 'Badagry', icon: '🏛️' },
            { name: 'Eko', icon: '✨' },
          ],
        },
      },
      {
        section: 'sponsors',
        content: {
          title: 'SPONSORS & PARTNERS',
          description: 'Partner With Afro Vista Experience – Nigeria Chapter',
          subtitle: 'Afro Vista connects brands directly with a high-value international audience of professionals, founders, creatives, influencers, and diaspora investors.',
          tiers: {
            gold: [{ name: 'Air Peace Airline' }],
            silver: [
              { name: 'Radiant Glow Botanical' },
              { name: 'Simple Rooms Rental' },
              { name: 'Biodeb Consulting UK' },
            ],
            bronze: [
              { name: 'Taremtec' },
              { name: 'BCP Logo' },
              { name: 'Verisure' },
              { name: 'ER' },
            ],
          },
        },
      },
      {
        section: 'gallery',
        content: {
          title: 'GALLERY',
          images: [
            { id: 1, title: 'Nigerian Culture', category: 'culture' },
            { id: 2, title: 'Live Performance', category: 'entertainment' },
            { id: 3, title: 'Luxury Venues', category: 'venues' },
            { id: 4, title: 'Global Community', category: 'community' },
            { id: 5, title: 'Heritage Tours', category: 'culture' },
            { id: 6, title: 'Networking Events', category: 'events' },
          ],
        },
      },
    ]);

    console.log('✅ CMS content created');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Admin Credentials:');
    console.log('   Email: admin@afrovista.uk');
    console.log('   Password: Admin123!');
    console.log('\n🎟️ Ticket Prices:');
    console.log('   Standard: £395');
    console.log('   Premium: £695');
    console.log('   Platinum: £995');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

seed();
