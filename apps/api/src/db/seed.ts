import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './schema';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { eq } from 'drizzle-orm';
import { randomUUID } from 'crypto';
import { hashPassword } from 'better-auth/crypto';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

async function seed() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle(pool, { schema });

  try {
    // Seed super admin user in Better Auth user table
    const existingAdmin = await db
      .select()
      .from(schema.user)
      .where(eq(schema.user.email, 'admin@gmail.com'))
      .limit(1);

    if (existingAdmin.length === 0) {
      const userId = randomUUID();
      const passwordHash = await hashPassword('Admin@123');

      await db.insert(schema.user).values({
        id: userId,
        name: 'Super Admin',
        email: 'admin@gmail.com',
        emailVerified: true,
        role: 'super_admin',
      });

      await db.insert(schema.account).values({
        id: randomUUID(),
        accountId: userId,
        providerId: 'credential',
        userId,
        password: passwordHash,
      });

      console.log('Super admin created successfully!');
      console.log('Email: admin@gmail.com');
      console.log('Password: Admin@123');
    } else {
      // Ensure existing admin has super_admin role
      if (existingAdmin[0].role !== 'super_admin') {
        await db
          .update(schema.user)
          .set({ role: 'super_admin' })
          .where(eq(schema.user.email, 'admin@gmail.com'));
        console.log('Updated existing admin to super_admin role.');
      }
      console.log('Super admin already exists, skipping.');
    }

    // Seed company profile
    const existingProfile = await db
      .select()
      .from(schema.companyProfiles)
      .limit(1);

    if (existingProfile.length === 0) {
      const [profile] = await db
        .insert(schema.companyProfiles)
        .values({
          companyName: 'Boiler Plate',
          companyDescription: 'Nextjs turbo Repo Boiler Plate',
          address: 'Kathmandu, Nepal',
          phoneNumber: '+977-9800000000',
          email: 'info@nepaltech.com',
          logoKey: '',
          footerLogoKey: '',
          faviconKey: '',
          whatsappNumber: '+977-9800000000',
          googleMap: '<iframe>...</iframe>',
          // Stored as HSL strings (ThemeStyles converts them to hex):
          // primary = navy #0B2447, secondary = orange #F97316
          primaryColor: '215 73.2% 16.1%',
          secondaryColor: '24.6 95% 53.1%',
          textForeground: '222.2 84% 4.9%',
          facebookUrl: 'https://facebook.com/mycompany',
          instagramUrl: 'https://instagram.com/mycompany',
          isActive: true,
        })
        .returning();

      await db
        .insert(schema.seoMetas)
        .values({
          metaTitle: 'My Awesome Page Title',
          metaDescription: 'This is a description of my awesome page.',
          canonicalUrl: 'https://example.com/canonical-url',
          metaRobots: 'index, follow',
          ogTitle: 'OG Title',
          ogDescription: 'OG Description',
          ogImageKey: 'media/seo/og-image.jpg',
          companyProfileId: profile.id,
        });

      console.log('Company profile created successfully!');
    } else {
      // Only upgrade the colours if the profile still has the boilerplate
      // defaults — never override colours chosen in the dashboard.
      // HSL values below convert back to navy #0B2447 / orange #F97316.
      const profile = existingProfile[0];
      if (
        profile.primaryColor === '221.2 83.2% 53.3%' &&
        profile.secondaryColor === '210 40% 96.1%'
      ) {
        await db
          .update(schema.companyProfiles)
          .set({
            primaryColor: '215 73.2% 16.1%',
            secondaryColor: '24.6 95% 53.1%',
          })
          .where(eq(schema.companyProfiles.id, profile.id));
        console.log('Company profile colours updated to logistics navy/orange.');
      }
      console.log('Company profile already exists, skipping.');
    }

    console.log('\n--- Seeding Permissions ---');
    const permissionsData = [
      { resource: 'blog', action: 'read', key: 'blog.read', description: 'View blogs' },
      { resource: 'blog', action: 'create', key: 'blog.create', description: 'Create new blogs' },
      { resource: 'blog', action: 'edit', key: 'blog.edit', description: 'Edit existing blogs' },
      { resource: 'blog', action: 'delete', key: 'blog.delete', description: 'Delete blogs' },
      
      { resource: 'service', action: 'read', key: 'service.read', description: 'View services' },
      { resource: 'service', action: 'create', key: 'service.create', description: 'Create new services' },
      { resource: 'service', action: 'edit', key: 'service.edit', description: 'Edit existing services' },
      { resource: 'service', action: 'delete', key: 'service.delete', description: 'Delete services' },
      
      { resource: 'testimonial', action: 'read', key: 'testimonial.read', description: 'View testimonials' },
      { resource: 'testimonial', action: 'create', key: 'testimonial.create', description: 'Create new testimonials' },
      { resource: 'testimonial', action: 'edit', key: 'testimonial.edit', description: 'Edit existing testimonials' },
      { resource: 'testimonial', action: 'delete', key: 'testimonial.delete', description: 'Delete testimonials' },
      
      { resource: 'team', action: 'read', key: 'team.read', description: 'View team members' },
      { resource: 'team', action: 'create', key: 'team.create', description: 'Create new team members' },
      { resource: 'team', action: 'edit', key: 'team.edit', description: 'Edit existing team members' },
      { resource: 'team', action: 'delete', key: 'team.delete', description: 'Delete team members' },
      
      { resource: 'faq', action: 'read', key: 'faq.read', description: 'View FAQs' },
      { resource: 'faq', action: 'create', key: 'faq.create', description: 'Create new FAQs' },
      { resource: 'faq', action: 'edit', key: 'faq.edit', description: 'Edit existing FAQs' },
      { resource: 'faq', action: 'delete', key: 'faq.delete', description: 'Delete FAQs' },
      
      { resource: 'brand', action: 'read', key: 'brand.read', description: 'View brands' },
      { resource: 'brand', action: 'create', key: 'brand.create', description: 'Create new brands' },
      { resource: 'brand', action: 'edit', key: 'brand.edit', description: 'Edit existing brands' },
      { resource: 'brand', action: 'delete', key: 'brand.delete', description: 'Delete brands' },

      { resource: 'coverage', action: 'read', key: 'coverage.read', description: 'View coverage areas' },
      { resource: 'coverage', action: 'create', key: 'coverage.create', description: 'Create new coverage areas' },
      { resource: 'coverage', action: 'edit', key: 'coverage.edit', description: 'Edit existing coverage areas' },
      { resource: 'coverage', action: 'delete', key: 'coverage.delete', description: 'Delete coverage areas' },

      { resource: 'logcategory', action: 'read', key: 'logcategory.read', description: 'View logistics categories' },
      { resource: 'logcategory', action: 'create', key: 'logcategory.create', description: 'Create new logistics categories' },
      { resource: 'logcategory', action: 'edit', key: 'logcategory.edit', description: 'Edit existing logistics categories' },
      { resource: 'logcategory', action: 'delete', key: 'logcategory.delete', description: 'Delete logistics categories' },

      { resource: 'route', action: 'read', key: 'route.read', description: 'View routes' },
      { resource: 'route', action: 'create', key: 'route.create', description: 'Create new routes' },
      { resource: 'route', action: 'edit', key: 'route.edit', description: 'Edit existing routes' },
      { resource: 'route', action: 'delete', key: 'route.delete', description: 'Delete routes' },

      { resource: 'quoterequest', action: 'read', key: 'quoterequest.read', description: 'View quote requests' },
      { resource: 'quoterequest', action: 'create', key: 'quoterequest.create', description: 'Create new quote requests' },
      { resource: 'quoterequest', action: 'edit', key: 'quoterequest.edit', description: 'Edit existing quote requests' },
      { resource: 'quoterequest', action: 'delete', key: 'quoterequest.delete', description: 'Delete quote requests' },
      
      { resource: 'user', action: 'read', key: 'user.read', description: 'View users' },
      { resource: 'user', action: 'create', key: 'user.create', description: 'Create new users' },
      { resource: 'user', action: 'edit', key: 'user.edit', description: 'Edit existing users' },
      { resource: 'user', action: 'delete', key: 'user.delete', description: 'Delete users' },
      
      { resource: 'inquiry', action: 'read', key: 'inquiry.read', description: 'View inquiries' },
      { resource: 'inquiry', action: 'delete', key: 'inquiry.delete', description: 'Delete inquiries' },
      
      { resource: 'company_profile', action: 'read', key: 'company_profile.read', description: 'View company profile' },
      { resource: 'company_profile', action: 'edit', key: 'company_profile.edit', description: 'Edit company profile' },
      
      { resource: 'seo', action: 'read', key: 'seo.read', description: 'View SEO settings' },
      { resource: 'seo', action: 'edit', key: 'seo.edit', description: 'Edit SEO settings' },
      
      { resource: 'page_seo', action: 'read', key: 'page_seo.read', description: 'View page SEO' },
      { resource: 'page_seo', action: 'create', key: 'page_seo.create', description: 'Create new page SEO' },
      { resource: 'page_seo', action: 'edit', key: 'page_seo.edit', description: 'Edit existing page SEO' },
      { resource: 'page_seo', action: 'delete', key: 'page_seo.delete', description: 'Delete page SEO' },
      
      { resource: 'redirect', action: 'read', key: 'redirect.read', description: 'View redirects' },
      { resource: 'redirect', action: 'create', key: 'redirect.create', description: 'Create new redirects' },
      { resource: 'redirect', action: 'edit', key: 'redirect.edit', description: 'Edit existing redirects' },
      { resource: 'redirect', action: 'delete', key: 'redirect.delete', description: 'Delete redirects' },
      
      { resource: 'payment_settings', action: 'read', key: 'payment_settings.read', description: 'View payment settings' },
      { resource: 'payment_settings', action: 'edit', key: 'payment_settings.edit', description: 'Edit payment settings' },
      
      { resource: 'domain', action: 'read', key: 'domain.read', description: 'View custom domains' },
      { resource: 'domain', action: 'create', key: 'domain.create', description: 'Create new custom domains' },
      { resource: 'domain', action: 'edit', key: 'domain.edit', description: 'Edit existing custom domains' },
      { resource: 'domain', action: 'delete', key: 'domain.delete', description: 'Delete custom domains' },
      
      { resource: 'permission', action: 'read', key: 'permission.read', description: 'View permissions and roles' },
      { resource: 'permission', action: 'edit', key: 'permission.edit', description: 'Edit role permissions' },
      
      { resource: 'navigation', action: 'read', key: 'navigation.read', description: 'View navigation items' },
      { resource: 'navigation', action: 'edit', key: 'navigation.edit', description: 'Edit navigation items' },
      
      { resource: 'dashboard', action: 'view_stats', key: 'dashboard.view_stats', description: 'View dashboard statistics' },
    ];

    for (const perm of permissionsData) {
      const existing = await db
        .select()
        .from(schema.permissions)
        .where(eq(schema.permissions.key, perm.key))
        .limit(1);
      
      if (existing.length === 0) {
        await db.insert(schema.permissions).values(perm);
        console.log(`✓ Created permission: ${perm.key}`);
      }
    }

    console.log('\n--- Seeding Role Permissions ---');
    
    const allPermissions = await db.select().from(schema.permissions);
    const permissionMap = new Map(allPermissions.map(p => [p.key, p.id]));

    const rolePermissionsData = [
      { role: 'admin', permissions: [
        'blog.read', 'blog.create', 'blog.edit', 'blog.delete',
        'service.read', 'service.create', 'service.edit', 'service.delete',
        'testimonial.read', 'testimonial.create', 'testimonial.edit', 'testimonial.delete',
        'team.read', 'team.create', 'team.edit', 'team.delete',
        'faq.read', 'faq.create', 'faq.edit', 'faq.delete',
        'brand.read', 'brand.create', 'brand.edit', 'brand.delete',
        'coverage.read', 'coverage.create', 'coverage.edit', 'coverage.delete',
        'logcategory.read', 'logcategory.create', 'logcategory.edit', 'logcategory.delete',
        'route.read', 'route.create', 'route.edit', 'route.delete',
        'quoterequest.read', 'quoterequest.create', 'quoterequest.edit', 'quoterequest.delete',
        'user.read', 'user.create',
        'inquiry.read', 'inquiry.delete',
        'company_profile.read', 'company_profile.edit',
        'seo.read', 'seo.edit',
        'page_seo.read', 'page_seo.create', 'page_seo.edit', 'page_seo.delete',
        'redirect.read', 'redirect.create', 'redirect.edit', 'redirect.delete',
        'payment_settings.read',
        'domain.read', 'domain.create', 'domain.edit', 'domain.delete',
        'permission.read', 'permission.edit',
        'navigation.read', 'navigation.edit',
        'dashboard.view_stats',
      ]},
      { role: 'editor', permissions: [
        'blog.read', 'blog.create', 'blog.edit', 'blog.delete',
        'service.read', 'service.create', 'service.edit', 'service.delete',
        'testimonial.read', 'testimonial.create', 'testimonial.edit', 'testimonial.delete',
        'team.read', 'team.create', 'team.edit', 'team.delete',
        'faq.read', 'faq.create', 'faq.edit', 'faq.delete',
        'brand.read', 'brand.create', 'brand.edit', 'brand.delete',
        'coverage.read', 'coverage.create', 'coverage.edit', 'coverage.delete',
        'logcategory.read', 'logcategory.create', 'logcategory.edit', 'logcategory.delete',
        'route.read', 'route.create', 'route.edit', 'route.delete',
        'quoterequest.read', 'quoterequest.edit',
        'inquiry.read',
        'dashboard.view_stats',
      ]},
      { role: 'manager', permissions: [
        'blog.read',
        'service.read',
        'testimonial.read',
        'team.read',
        'faq.read',
        'brand.read',
        'coverage.read',
        'logcategory.read',
        'route.read',
        'quoterequest.read',
        'inquiry.read',
        'dashboard.view_stats',
      ]},
    ];

    for (const { role, permissions } of rolePermissionsData) {
      await db.delete(schema.rolePermissions).where(eq(schema.rolePermissions.role, role));
      
      for (const permKey of permissions) {
        const permId = permissionMap.get(permKey);
        if (permId) {
          await db.insert(schema.rolePermissions).values({
            role,
            permissionId: permId,
          });
        }
      }
      console.log(`✓ Assigned ${permissions.length} permissions to role: ${role}`);
    }

    console.log('\n--- Seeding Navigation Items ---');
    const existingNavItems = await db.select().from(schema.navigationItems).limit(1);

    if (existingNavItems.length === 0) {
      await db.insert(schema.navigationItems).values([
        { key: 'home', label: 'Home', path: '/', sortOrder: 1, isActive: true },
        { key: 'about', label: 'About', path: '/about', sortOrder: 2, isActive: true },
        { key: 'services', label: 'Services', path: '/services', sortOrder: 3, isActive: true },
        { key: 'blog', label: 'Blog', path: '/blog', sortOrder: 4, isActive: true },
        { key: 'contact', label: 'Contact', path: '/contact', sortOrder: 5, isActive: true },
      ]);
      console.log('✓ Navigation items seeded successfully!');
    } else {
      console.log('Navigation items already exist, skipping.');
    }

    console.log('\n--- Seeding Demo Coverage Areas ---');
    const coverageAreasData = [
      // Domestic — hub cities and regional centres across Nepal
      { name: 'Kathmandu Valley', slug: 'kathmandu-valley', type: 'DOMESTIC' as const, region: 'Bagmati Province', transitTime: 'Same day', deliveryDays: 1, codAvailable: true, description: 'Our head-office hub covering Kathmandu, Lalitpur and Bhaktapur with same-day pickup and delivery.', sortOrder: 1, isActive: true },
      { name: 'Pokhara', slug: 'pokhara', type: 'DOMESTIC' as const, region: 'Gandaki Province', transitTime: 'Overnight', deliveryDays: 1, codAvailable: true, description: 'Overnight line-haul from Kathmandu with next-morning delivery across Pokhara and nearby towns.', sortOrder: 2, isActive: true },
      { name: 'Chitwan', slug: 'chitwan', type: 'DOMESTIC' as const, region: 'Bagmati Province', transitTime: 'Same day - next day', deliveryDays: 1, codAvailable: true, description: 'Daily departures to Bharatpur, Sauraha and the wider Chitwan district.', sortOrder: 3, isActive: true },
      { name: 'Birgunj', slug: 'birgunj', type: 'DOMESTIC' as const, region: 'Madhesh Province', transitTime: '1-2 days', deliveryDays: 2, codAvailable: true, description: 'Key trade gateway at the India border with our dry-port and customs support team.', sortOrder: 4, isActive: true },
      { name: 'Biratnagar', slug: 'biratnagar', type: 'DOMESTIC' as const, region: 'Koshi Province', transitTime: '1-2 days', deliveryDays: 2, codAvailable: true, description: 'Eastern industrial hub served daily for parcels, cargo and COD deliveries.', sortOrder: 5, isActive: true },
      { name: 'Butwal', slug: 'butwal', type: 'DOMESTIC' as const, region: 'Lumbini Province', transitTime: '1-2 days', deliveryDays: 2, codAvailable: true, description: 'Central corridor hub connecting the Terai with the hill districts of Lumbini and Gandaki.', sortOrder: 6, isActive: true },
      { name: 'Nepalgunj', slug: 'nepalgunj', type: 'DOMESTIC' as const, region: 'Lumbini Province', transitTime: '2-3 days', deliveryDays: 3, codAvailable: true, description: 'Mid-western hub for cargo moving to and from Banke, Bardiya and Karnali routes.', sortOrder: 7, isActive: true },
      { name: 'Dhangadhi', slug: 'dhangadhi', type: 'DOMESTIC' as const, region: 'Sudurpashchim Province', transitTime: '3-4 days', deliveryDays: 4, codAvailable: true, description: 'Far-western delivery point covering Kailali, Kanchanpur and the Sudurpashchim hills.', sortOrder: 8, isActive: true },
      // International — countries we ship to and from regularly
      { name: 'India', slug: 'india', type: 'INTERNATIONAL' as const, region: 'South Asia', transitTime: '3-5 days', deliveryDays: 5, codAvailable: false, description: 'Daily cross-border movement via Birgunj and other border points, with customs support on both sides.', sortOrder: 9, isActive: true },
      { name: 'China', slug: 'china', type: 'INTERNATIONAL' as const, region: 'East Asia', transitTime: '5-8 days', deliveryDays: 8, codAvailable: false, description: 'Air and land imports from Guangzhou, Shenzhen and Yiwu with consolidation services.', sortOrder: 10, isActive: true },
      { name: 'United Arab Emirates', slug: 'united-arab-emirates', type: 'INTERNATIONAL' as const, region: 'Middle East', transitTime: '4-7 days', deliveryDays: 7, codAvailable: false, description: 'Air cargo to and from Dubai for trade goods, documents and personal effects.', sortOrder: 11, isActive: true },
      { name: 'United States', slug: 'united-states', type: 'INTERNATIONAL' as const, region: 'North America', transitTime: '7-12 days', deliveryDays: 12, codAvailable: false, description: 'Export courier and air freight for Nepali products, samples and e-commerce orders.', sortOrder: 12, isActive: true },
      { name: 'United Kingdom', slug: 'united-kingdom', type: 'INTERNATIONAL' as const, region: 'Europe', transitTime: '7-12 days', deliveryDays: 12, codAvailable: false, description: 'Courier and air exports to London and across the UK for garments, handicrafts and documents.', sortOrder: 13, isActive: true },
      { name: 'Australia', slug: 'australia', type: 'INTERNATIONAL' as const, region: 'Oceania', transitTime: '8-14 days', deliveryDays: 14, codAvailable: false, description: 'Air courier for parcels, documents and student and family shipments to major Australian cities.', sortOrder: 14, isActive: true },
      // International — gateway cities used as route endpoints
      { name: 'Kolkata', slug: 'kolkata', type: 'INTERNATIONAL' as const, region: 'India — Gateway City', transitTime: '4-6 days', deliveryDays: 6, codAvailable: false, description: 'Sea-freight gateway port for containers moving between overseas ports and Nepal via Birgunj.', sortOrder: 15, isActive: true },
      { name: 'Guangzhou', slug: 'guangzhou', type: 'INTERNATIONAL' as const, region: 'China — Air Gateway', transitTime: '5-8 days', deliveryDays: 8, codAvailable: false, description: 'Main air-cargo consolidation point for imports from southern China.', sortOrder: 16, isActive: true },
      { name: 'Shenzhen', slug: 'shenzhen', type: 'INTERNATIONAL' as const, region: 'China — Air Gateway', transitTime: '5-8 days', deliveryDays: 8, codAvailable: false, description: 'Electronics and e-commerce cargo consolidation with weekly air departures.', sortOrder: 17, isActive: true },
      { name: 'Dubai', slug: 'dubai', type: 'INTERNATIONAL' as const, region: 'UAE — Air Gateway', transitTime: '4-7 days', deliveryDays: 7, codAvailable: false, description: 'Middle East air hub for both inbound trade cargo and outbound exports.', sortOrder: 18, isActive: true },
      { name: 'London', slug: 'london', type: 'INTERNATIONAL' as const, region: 'United Kingdom — Gateway City', transitTime: '7-10 days', deliveryDays: 10, codAvailable: false, description: 'UK delivery gateway for courier exports from Nepal.', sortOrder: 19, isActive: true },
    ];

    const coverageIdByName = new Map<string, string>();
    for (const area of coverageAreasData) {
      const existing = await db
        .select()
        .from(schema.coverageAreas)
        .where(eq(schema.coverageAreas.name, area.name))
        .limit(1);

      if (existing.length === 0) {
        const [created] = await db
          .insert(schema.coverageAreas)
          .values(area)
          .returning();
        coverageIdByName.set(area.name, created.id);
        console.log(`✓ Created coverage area: ${area.name}`);
      } else {
        coverageIdByName.set(area.name, existing[0].id);
      }
    }

    console.log('\n--- Seeding Demo Logistics Categories ---');
    // Icon strings match the ICON_MAP in the public site's categories section
    const logisticsCategoriesData = [
      { name: 'Domestic Courier & COD', slug: 'domestic-courier-cod', icon: 'banknote', description: 'Parcel delivery across Nepal with cash-on-delivery collection and weekly settlement for sellers.', sortOrder: 1, isActive: true },
      { name: 'Express & Same-Day', slug: 'express-same-day', icon: 'zap', description: 'Priority same-day delivery inside Kathmandu Valley and overnight delivery to major cities.', sortOrder: 2, isActive: true },
      { name: 'Cargo & Road Freight', slug: 'cargo-road-freight', icon: 'truck', description: 'Full-truck and shared cargo movement between cities, industrial areas and border points.', sortOrder: 3, isActive: true },
      { name: 'Air Freight', slug: 'air-freight', icon: 'plane', description: 'Domestic and international air cargo with airport-to-door handling and fast transit times.', sortOrder: 4, isActive: true },
      { name: 'Sea Freight (FCL/LCL)', slug: 'sea-freight', icon: 'ship', description: 'Full-container and shared-container shipping through Kolkata port for imports and exports.', sortOrder: 5, isActive: true },
      { name: 'Customs Clearance', slug: 'customs-clearance', icon: 'clipboard', description: 'Documentation, duty calculation and clearance support at customs and dry-port points.', sortOrder: 6, isActive: true },
      { name: 'Warehousing & 3PL', slug: 'warehousing-3pl', icon: 'boxes', description: 'Storage, inventory handling, packing and dispatch for businesses that ship regularly.', sortOrder: 7, isActive: true },
      { name: 'Returns & Reverse Pickup', slug: 'returns-reverse-pickup', icon: 'returns', description: 'We collect returns from your customers and bring them back to you, tracked at every step.', sortOrder: 8, isActive: true },
    ];

    const logCategoryIdByName = new Map<string, string>();
    for (const category of logisticsCategoriesData) {
      const existing = await db
        .select()
        .from(schema.logisticsCategories)
        .where(eq(schema.logisticsCategories.name, category.name))
        .limit(1);

      if (existing.length === 0) {
        const [created] = await db
          .insert(schema.logisticsCategories)
          .values(category)
          .returning();
        logCategoryIdByName.set(category.name, created.id);
        console.log(`✓ Created logistics category: ${category.name}`);
      } else {
        logCategoryIdByName.set(category.name, existing[0].id);
      }
    }

    console.log('\n--- Seeding Demo Routes ---');
    const routesData = [
      {
        title: 'Kathmandu to Pokhara Cargo',
        slug: 'kathmandu-to-pokhara-cargo',
        originName: 'Kathmandu Valley',
        destinationName: 'Pokhara',
        categoryName: 'Cargo & Road Freight',
        mode: 'ROAD' as const,
        transitTime: 'Overnight (12-18 hours)',
        startingPricePerKg: '35.00',
        minCharge: '500.00',
        codAvailable: true,
        description: 'Our busiest domestic lane. Cargo leaves Kathmandu every evening and is ready for delivery in Pokhara the next morning — ideal for shop restocking and e-commerce fulfilment.',
        includedServices: ['Door pickup in Kathmandu Valley', 'Overnight line-haul', 'Live tracking', 'COD collection available'],
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Kathmandu to Birgunj Cargo',
        slug: 'kathmandu-to-birgunj-cargo',
        originName: 'Kathmandu Valley',
        destinationName: 'Birgunj',
        categoryName: 'Cargo & Road Freight',
        mode: 'ROAD' as const,
        transitTime: '1-2 days',
        startingPricePerKg: '30.00',
        minCharge: '450.00',
        codAvailable: true,
        description: 'Daily road freight to the Birgunj trade corridor, connecting Kathmandu businesses with the dry port, customs point and Terai markets.',
        includedServices: ['Door pickup in Kathmandu Valley', 'Daily departure', 'Dry-port delivery option', 'COD collection available'],
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Kathmandu to Biratnagar Cargo',
        slug: 'kathmandu-to-biratnagar-cargo',
        originName: 'Kathmandu Valley',
        destinationName: 'Biratnagar',
        categoryName: 'Cargo & Road Freight',
        mode: 'ROAD' as const,
        transitTime: '1-2 days',
        startingPricePerKg: '40.00',
        minCharge: '500.00',
        codAvailable: true,
        description: 'Regular cargo service to the eastern industrial hub of Biratnagar for raw materials, finished goods and retail stock.',
        includedServices: ['Door pickup in Kathmandu Valley', 'Warehouse drop option', 'Live tracking', 'COD collection available'],
        featured: false,
        status: 'active' as const,
      },
      {
        title: 'Kathmandu to Chitwan Courier',
        slug: 'kathmandu-to-chitwan-courier',
        originName: 'Kathmandu Valley',
        destinationName: 'Chitwan',
        categoryName: 'Domestic Courier & COD',
        mode: 'COURIER' as const,
        transitTime: 'Same day - next day',
        startingPricePerKg: '25.00',
        minCharge: '350.00',
        codAvailable: true,
        description: 'Fast courier lane to Bharatpur and Sauraha for parcels, documents and online orders, with cash-on-delivery for sellers.',
        includedServices: ['Same-day dispatch', 'Doorstep delivery', 'COD collection', 'SMS delivery updates'],
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Kathmandu to Nepalgunj Cargo',
        slug: 'kathmandu-to-nepalgunj-cargo',
        originName: 'Kathmandu Valley',
        destinationName: 'Nepalgunj',
        categoryName: 'Cargo & Road Freight',
        mode: 'ROAD' as const,
        transitTime: '2-3 days',
        startingPricePerKg: '55.00',
        minCharge: '600.00',
        codAvailable: true,
        description: 'Long-haul road freight to the mid-western hub of Nepalgunj, serving Banke, Bardiya and onward Karnali routes.',
        includedServices: ['Door pickup in Kathmandu Valley', 'Scheduled departures', 'Live tracking', 'COD collection available'],
        featured: false,
        status: 'active' as const,
      },
      {
        title: 'Kathmandu to Butwal Courier',
        slug: 'kathmandu-to-butwal-courier',
        originName: 'Kathmandu Valley',
        destinationName: 'Butwal',
        categoryName: 'Domestic Courier & COD',
        mode: 'COURIER' as const,
        transitTime: '1-2 days',
        startingPricePerKg: '30.00',
        minCharge: '400.00',
        codAvailable: true,
        description: 'Courier and cargo service to Butwal and the Lumbini corridor for e-commerce parcels and business stock.',
        includedServices: ['Doorstep delivery', 'COD collection', 'Weekly seller settlement', 'Live tracking'],
        featured: false,
        status: 'active' as const,
      },
      {
        title: 'Kolkata to Kathmandu Sea + Road Freight',
        slug: 'kolkata-to-kathmandu-sea-road-freight',
        originName: 'Kolkata',
        destinationName: 'Kathmandu Valley',
        categoryName: 'Sea Freight (FCL/LCL)',
        mode: 'MULTIMODAL' as const,
        transitTime: '5-7 days',
        startingPricePerKg: '85.00',
        minCharge: '5000.00',
        codAvailable: false,
        description: 'Containers arriving at Kolkata port are cleared, moved to Birgunj dry port and delivered to Kathmandu under one booking — FCL and LCL both handled.',
        includedServices: ['FCL & LCL handling', 'Port and transit documentation', 'Customs clearance support', 'Door delivery in Kathmandu'],
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Guangzhou to Kathmandu Air Freight',
        slug: 'guangzhou-to-kathmandu-air-freight',
        originName: 'Guangzhou',
        destinationName: 'Kathmandu Valley',
        categoryName: 'Air Freight',
        mode: 'AIR' as const,
        transitTime: '5-8 days',
        startingPricePerKg: '650.00',
        minCharge: '8000.00',
        codAvailable: false,
        description: 'Consolidated air imports from Guangzhou for garments, machinery and consumer goods, with customs help on arrival at TIA.',
        includedServices: ['Supplier pickup in Guangzhou', 'Consolidation & repacking', 'Air waybill tracking', 'Customs clearance support'],
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Dubai to Kathmandu Air Freight',
        slug: 'dubai-to-kathmandu-air-freight',
        originName: 'Dubai',
        destinationName: 'Kathmandu Valley',
        categoryName: 'Air Freight',
        mode: 'AIR' as const,
        transitTime: '4-7 days',
        startingPricePerKg: '550.00',
        minCharge: '7500.00',
        codAvailable: false,
        description: 'Regular air cargo from Dubai for electronics, spare parts and trade goods, delivered door-to-door in Nepal.',
        includedServices: ['Dubai warehouse receiving', 'Weekly flights', 'Customs clearance support', 'Door delivery in Nepal'],
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Shenzhen to Kathmandu Air Freight',
        slug: 'shenzhen-to-kathmandu-air-freight',
        originName: 'Shenzhen',
        destinationName: 'Kathmandu Valley',
        categoryName: 'Air Freight',
        mode: 'AIR' as const,
        transitTime: '5-8 days',
        startingPricePerKg: '620.00',
        minCharge: '8000.00',
        codAvailable: false,
        description: 'Electronics and e-commerce cargo from Shenzhen factories, consolidated and flown to Kathmandu with full tracking.',
        includedServices: ['Factory pickup coordination', 'Consolidation', 'Air waybill tracking', 'Customs clearance support'],
        featured: false,
        status: 'active' as const,
      },
      {
        title: 'Kathmandu to Dubai Air Export',
        slug: 'kathmandu-to-dubai-air-export',
        originName: 'Kathmandu Valley',
        destinationName: 'Dubai',
        categoryName: 'Air Freight',
        mode: 'AIR' as const,
        transitTime: '4-6 days',
        startingPricePerKg: '480.00',
        minCharge: '6000.00',
        codAvailable: false,
        description: 'Export air freight from Kathmandu to Dubai for Nepali products, samples and commercial shipments, with export documentation handled.',
        includedServices: ['Export documentation', 'TIA cargo handling', 'Air waybill tracking', 'Delivery to Dubai address'],
        featured: false,
        status: 'active' as const,
      },
      {
        title: 'Kathmandu to London Courier',
        slug: 'kathmandu-to-london-courier',
        originName: 'Kathmandu Valley',
        destinationName: 'London',
        categoryName: 'Express & Same-Day',
        mode: 'COURIER' as const,
        transitTime: '7-10 days',
        startingPricePerKg: '950.00',
        minCharge: '3500.00',
        codAvailable: false,
        description: 'International courier from Kathmandu to London for documents, handicrafts, garments and gift parcels — door-to-door with end-to-end tracking.',
        includedServices: ['Door pickup in Kathmandu', 'Export customs handling', 'End-to-end tracking', 'Doorstep delivery in London'],
        featured: false,
        status: 'active' as const,
      },
    ];

    const routeIdBySlug = new Map<string, string>();
    for (const route of routesData) {
      const existing = await db
        .select()
        .from(schema.routes)
        .where(eq(schema.routes.slug, route.slug))
        .limit(1);

      if (existing.length === 0) {
        const { originName, destinationName, categoryName, ...routeValues } = route;
        const [created] = await db
          .insert(schema.routes)
          .values({
            ...routeValues,
            originId: coverageIdByName.get(originName)!,
            destinationId: coverageIdByName.get(destinationName)!,
            categoryId: logCategoryIdByName.get(categoryName) ?? null,
          })
          .returning();
        routeIdBySlug.set(route.slug, created.id);
        console.log(`✓ Created route: ${route.title}`);
      } else {
        routeIdBySlug.set(route.slug, existing[0].id);
      }
    }

    console.log('\n--- Seeding Demo Services ---');
    const existingServices = await db.select().from(schema.services).limit(1);

    if (existingServices.length === 0) {
      await db.insert(schema.services).values([
        {
          name: 'Air Freight',
          slug: 'air-freight',
          shortDescription: 'Fast international and domestic air cargo with consolidation and customs support.',
          description: 'For cargo that cannot wait for the road, our air freight team consolidates shipments from Guangzhou, Shenzhen, Dubai and other hubs and flies them into Tribhuvan International Airport, then handles customs and final delivery. Domestic air options are also available for urgent intercity shipments.',
          features: ['Weekly consolidations from China & UAE', 'Airport-to-door delivery', 'Air waybill tracking', 'Customs clearance support'],
          isActive: true,
          sortOrder: 1,
        },
        {
          name: 'Sea Freight',
          slug: 'sea-freight',
          shortDescription: 'FCL and LCL container shipping through Kolkata port for bulk imports and exports.',
          description: 'Sea freight is the most economical way to move bulk cargo to and from Nepal. We book full containers (FCL) and shared containers (LCL) through Kolkata port, manage the transit documentation, and move your container via Birgunj dry port to your warehouse.',
          features: ['FCL & LCL booking', 'Kolkata port handling', 'Transit documentation', 'Birgunj dry-port coordination'],
          isActive: true,
          sortOrder: 2,
        },
        {
          name: 'Road Freight',
          slug: 'road-freight',
          shortDescription: 'Full-truck and shared cargo movement between Nepali cities and border points.',
          description: 'From a few cartons to a full truck, our road network connects Kathmandu with Pokhara, Birgunj, Biratnagar, Butwal, Nepalgunj and beyond. Scheduled departures, careful loading and live tracking keep your stock moving on time.',
          features: ['Full-truck & shared cargo', 'Daily departures on main lanes', 'Live tracking', 'Loading & unloading support'],
          isActive: true,
          sortOrder: 3,
        },
        {
          name: 'Domestic Courier & COD',
          slug: 'domestic-courier-cod',
          shortDescription: 'Parcel delivery across Nepal with cash-on-delivery and weekly seller settlement.',
          description: 'Built for online sellers and shops: we deliver parcels to all major cities and towns, collect cash on delivery from your customers, and settle your COD amount weekly with a clear statement. Returns are collected and brought back to you just as carefully.',
          features: ['Delivery across Nepal', 'Cash-on-delivery collection', 'Weekly COD settlement', 'Returns & reverse pickup'],
          isActive: true,
          sortOrder: 4,
        },
        {
          name: 'Warehousing & 3PL',
          slug: 'warehousing-3pl',
          shortDescription: 'Secure storage, inventory handling, packing and dispatch for growing businesses.',
          description: 'Store your stock in our Kathmandu warehouse and let us handle the rest — receiving, inventory counts, pick and pack, labelling and dispatch on every order. You get storage that scales with your sales instead of a fixed godown cost.',
          features: ['Secure Kathmandu warehouse', 'Inventory management', 'Pick, pack & labelling', 'Same-day dispatch'],
          isActive: true,
          sortOrder: 5,
        },
        {
          name: 'Customs Clearance',
          slug: 'customs-clearance',
          shortDescription: 'Documentation, duty guidance and clearance at customs points and dry ports.',
          description: 'Customs paperwork is where most shipments get delayed. Our clearance team prepares your documents, guides you on duties and taxes, and represents your shipment at TIA cargo, Birgunj dry port and border customs points until it is released.',
          features: ['Document preparation & checking', 'Duty & tax guidance', 'TIA and dry-port clearance', 'Border customs support'],
          isActive: true,
          sortOrder: 6,
        },
        {
          name: 'Door-to-Door Delivery',
          slug: 'door-to-door-delivery',
          shortDescription: 'One booking from your door to your customer or supplier door, anywhere we serve.',
          description: 'Give us the pickup and delivery addresses and we handle everything in between — collection, packing checks, transport, customs where needed, and final delivery with proof of delivery shared with you.',
          features: ['Single point of contact', 'Pickup & delivery included', 'Proof of delivery', 'Domestic & international'],
          isActive: true,
          sortOrder: 7,
        },
        {
          name: 'Express & Same-Day',
          slug: 'express-same-day',
          shortDescription: 'Same-day delivery inside Kathmandu Valley and overnight to major cities.',
          description: 'Urgent documents, samples and parcels move first with our express service. Book before the daily cut-off and we deliver the same day inside the Valley, or overnight to Pokhara, Chitwan and other major cities.',
          features: ['Same-day Valley delivery', 'Overnight intercity options', 'Priority handling', 'Real-time delivery updates'],
          isActive: true,
          sortOrder: 8,
        },
      ]);
      console.log('✓ Demo services seeded successfully!');
    } else {
      console.log('Services already exist, skipping.');
    }

    console.log('\n--- Seeding Demo Testimonials ---');
    const existingTestimonials = await db.select().from(schema.testimonials).limit(1);

    if (existingTestimonials.length === 0) {
      await db.insert(schema.testimonials).values([
        {
          name: 'Anisha Shrestha',
          message: 'I sell clothing online from Kathmandu and they handle all my deliveries. COD is settled every week without me having to chase anyone, and my customers in Pokhara get their orders the next day.',
          designation: 'E-commerce Seller, Kathmandu',
          sortOrder: 1,
        },
        {
          name: 'Rajesh Agrawal',
          message: 'We import electronics through Kolkata and Birgunj. Their customs team cleared our container without the usual delays and kept us updated at every step until it reached our Kathmandu warehouse.',
          designation: 'Importer, Birgunj',
          sortOrder: 2,
        },
        {
          name: 'Suman Thapa',
          message: 'We export handmade felt products to the UK. They pick up from our workshop, handle the export paperwork and we can track every parcel until it is delivered in London. Very reliable for a small exporter like us.',
          designation: 'Handicraft Exporter, Lalitpur',
          sortOrder: 3,
        },
        {
          name: 'Binod Pokharel',
          message: 'My store in Pokhara restocks from Kathmandu twice a week. The overnight cargo has been on time for months, and if anything is delayed I get a call before I even notice.',
          designation: 'Retail Store Owner, Pokhara',
          sortOrder: 4,
        },
      ]);
      console.log('✓ Demo testimonials seeded successfully!');
    } else {
      console.log('Testimonials already exist, skipping.');
    }

    console.log('\n--- Seeding Demo FAQs ---');
    const existingFaqs = await db.select().from(schema.faqs).limit(1);

    if (existingFaqs.length === 0) {
      await db.insert(schema.faqs).values([
        {
          question: 'How is the shipping price calculated?',
          answer: 'Domestic shipping is priced by weight (per kg) with a minimum charge per shipment, and the rate depends on the route. International air freight is priced by chargeable weight — the greater of actual weight and volumetric weight — while sea freight is priced per container (FCL) or per cubic metre (LCL). Send us a quote request with your cargo details and we will confirm the exact price before you book.',
          sortOrder: 1,
          isActive: true,
        },
        {
          question: 'How can I track my shipment?',
          answer: 'Once your booking is confirmed, you receive a tracking code (starting with LOG-). Enter it on the Track page of this website to see the current status and the full history of your shipment — from pickup to delivery. You can also call or message us with your code and our support team will update you.',
          sortOrder: 2,
          isActive: true,
        },
        {
          question: 'When do I receive my COD money?',
          answer: 'Cash collected on delivery is settled to sellers weekly, with a statement showing every delivered order, the amount collected and any delivery charges deducted. If you ship in high volume, talk to us about a custom settlement schedule.',
          sortOrder: 3,
          isActive: true,
        },
        {
          question: 'What documents do I need for international shipping?',
          answer: 'For imports you generally need a commercial invoice, packing list, and your PAN/VAT and firm registration; some goods also need permits or certificates of origin. For exports we guide you through the invoice, packing list and customs declaration. Our customs team checks your documents before the shipment moves so nothing is held up at the border.',
          sortOrder: 4,
          isActive: true,
        },
        {
          question: 'What happens if my cargo is damaged?',
          answer: 'Report any damage to us within 24 hours of delivery with photos of the packaging and goods. We record a claim, verify it against the shipment documents and condition at pickup, and process compensation as per the terms agreed at booking. For high-value cargo we recommend declaring the value and taking cargo insurance, which we can arrange.',
          sortOrder: 5,
          isActive: true,
        },
        {
          question: 'How do I schedule a pickup?',
          answer: 'Request a quote or call us before the daily cut-off (2 PM for same-day pickup inside Kathmandu Valley) and our rider or vehicle will collect from your address. Regular shippers can set a fixed daily pickup time so you never have to book each time.',
          sortOrder: 6,
          isActive: true,
        },
      ]);
      console.log('✓ Demo FAQs seeded successfully!');
    } else {
      console.log('FAQs already exist, skipping.');
    }

    console.log('\n--- Seeding Demo Team Members ---');
    const existingTeam = await db.select().from(schema.teamMembers).limit(1);

    if (existingTeam.length === 0) {
      await db.insert(schema.teamMembers).values([
        {
          name: 'Arjun Basnet',
          slug: 'arjun-basnet',
          designation: 'Managing Director',
          message: 'Building a logistics company Nepali businesses can rely on — honest pricing, real tracking and delivery promises we actually keep.',
          sortOrder: 1,
        },
        {
          name: 'Kabita Sharma',
          slug: 'kabita-sharma',
          designation: 'Operations Manager',
          message: 'Runs our hub, fleet and route network so every shipment leaves on schedule and arrives as promised.',
          sortOrder: 2,
        },
        {
          name: 'Ramesh Yadav',
          slug: 'ramesh-yadav',
          designation: 'Customs & Clearance Lead',
          message: 'Based between Birgunj and Kathmandu, he makes sure import and export files clear customs without unnecessary delays.',
          sortOrder: 3,
        },
        {
          name: 'Prerana Gurung',
          slug: 'prerana-gurung',
          designation: 'Customer Support Lead',
          message: 'The first voice you hear when you call us — she tracks down answers for every shipment question, big or small.',
          sortOrder: 4,
        },
      ]);
      console.log('✓ Demo team members seeded successfully!');
    } else {
      console.log('Team members already exist, skipping.');
    }

    console.log('\n--- Seeding Demo Brands ---');
    const existingBrands = await db.select().from(schema.brands).limit(1);

    if (existingBrands.length === 0) {
      await db.insert(schema.brands).values([
        { name: 'SkyLink Air Cargo', sortOrder: 1, isActive: true },
        { name: 'OceanBridge Shipping', sortOrder: 2, isActive: true },
        { name: 'Highway Trucking Alliance', sortOrder: 3, isActive: true },
        { name: 'PrimeStore Warehousing', sortOrder: 4, isActive: true },
        { name: 'CityDash Courier Network', sortOrder: 5, isActive: true },
        { name: 'SwiftSettle Payments', sortOrder: 6, isActive: true },
      ]);
      console.log('✓ Demo brands (partners) seeded successfully!');
    } else {
      console.log('Brands already exist, skipping.');
    }

    console.log('\n--- Seeding Demo Quote Requests ---');
    const existingQuoteRequests = await db.select().from(schema.quoteRequests).limit(1);

    if (existingQuoteRequests.length === 0) {
      const toDateString = (date: Date) => date.toISOString().slice(0, 10);
      const daysFromNow = (days: number) => {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return toDateString(date);
      };
      const daysAgo = (days: number) => {
        const date = new Date();
        date.setDate(date.getDate() - days);
        return date;
      };

      const [domesticRequest] = await db
        .insert(schema.quoteRequests)
        .values({
          type: 'DOMESTIC' as const,
          origin: 'Kathmandu',
          destination: 'Pokhara',
          originCoverageId: coverageIdByName.get('Kathmandu Valley') ?? null,
          destinationCoverageId: coverageIdByName.get('Pokhara') ?? null,
          categoryId: logCategoryIdByName.get('Domestic Courier & COD') ?? null,
          routeId: routeIdBySlug.get('kathmandu-to-pokhara-cargo') ?? null,
          cargoType: 'Garments — e-commerce parcels',
          weightKg: '45.00',
          dimensions: '60 x 40 x 40 cm cartons',
          pieces: 12,
          readyDate: daysFromNow(1),
          codAmount: '18500.00',
          senderName: 'Anisha Shrestha',
          senderPhone: '+977-9851000011',
          senderEmail: 'anisha.store.demo@example.com',
          senderCompany: 'Anisha Fashion Store',
          pickupAddress: 'Thamel, Kathmandu',
          deliveryAddress: 'Lakeside, Pokhara',
          notes: 'Daily e-commerce dispatch — please collect before 4 PM.',
          status: 'NEW' as const,
        })
        .returning();

      await db.insert(schema.quoteRequestStatusHistory).values({
        quoteRequestId: domesticRequest.id,
        status: 'NEW' as const,
        notes: 'Quote request received',
      });

      const [internationalRequest] = await db
        .insert(schema.quoteRequests)
        .values({
          trackingCode: 'LOG-2026-0001',
          type: 'INTERNATIONAL' as const,
          origin: 'Kolkata',
          destination: 'Kathmandu',
          originCoverageId: coverageIdByName.get('Kolkata') ?? null,
          destinationCoverageId: coverageIdByName.get('Kathmandu Valley') ?? null,
          categoryId: logCategoryIdByName.get('Sea Freight (FCL/LCL)') ?? null,
          routeId: routeIdBySlug.get('kolkata-to-kathmandu-sea-road-freight') ?? null,
          cargoType: 'Consumer electronics',
          weightKg: '850.00',
          dimensions: 'Palletised cartons',
          pieces: 40,
          readyDate: daysFromNow(-3),
          incoterm: 'CIF',
          cargoValue: '1450000.00',
          cargoCurrency: 'NPR',
          customsHelpNeeded: true,
          senderName: 'Rajesh Agrawal',
          senderPhone: '+977-9851000022',
          senderEmail: 'agrawal.traders.demo@example.com',
          senderCompany: 'Agrawal Traders',
          pickupAddress: 'Kolkata port warehouse',
          deliveryAddress: 'Sinamangal, Kathmandu warehouse',
          notes: 'Requires customs clearance support at Birgunj dry port.',
          status: 'CONFIRMED' as const,
        })
        .returning();

      await db.insert(schema.quoteRequestStatusHistory).values([
        {
          quoteRequestId: internationalRequest.id,
          status: 'NEW' as const,
          notes: 'Quote request received',
          createdAt: daysAgo(3),
        },
        {
          quoteRequestId: internationalRequest.id,
          status: 'QUOTED' as const,
          notes: 'Quote shared with the customer',
          createdAt: daysAgo(2),
        },
        {
          quoteRequestId: internationalRequest.id,
          status: 'CONFIRMED' as const,
          notes: 'Booking confirmed — tracking code issued',
          createdAt: daysAgo(1),
        },
      ]);

      console.log('✓ Demo quote requests seeded successfully!');
    } else {
      console.log('Quote requests already exist, skipping.');
    }

    console.log('\n✅ All permissions seeded successfully!');
  } catch (error) {
    console.error('Seed failed:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

seed();
