import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create Organization
  const organization = await prisma.organization.create({
    data: {
      name: 'UzoShop',
      nameHe: 'יוזו-שופ',
      logo: null,
    },
  });

  console.log('✅ Created organization:', organization.nameHe);

  // Create Super Admin User
  const hashedPassword = await bcrypt.hash('admin123', 10);

  const superAdmin = await prisma.user.create({
    data: {
      email: 'admin@uzoshop.com',
      username: 'admin',
      password: hashedPassword,
      firstName: 'מנהל',
      lastName: 'ראשי',
      role: 'SUPER_ADMIN',
      isActive: true,
      organizationId: organization.id,
    },
  });

  console.log('✅ Created Super Admin:', superAdmin.email);

  // Create Departments
  const marketingDept = await prisma.department.create({
    data: {
      name: 'Marketing',
      nameHe: 'שיווק',
      description: 'מחלקת השיווק - קריאייטיב, פרסום, ניהול מדיה חברתית',
      color: '#FF6B6B',
      organizationId: organization.id,
    },
  });

  const customerServiceDept = await prisma.department.create({
    data: {
      name: 'Customer Service',
      nameHe: 'שירות לקוחות',
      description: 'מחלקת שירות לקוחות - תמיכה, טיפול בפניות',
      color: '#4ECDC4',
      organizationId: organization.id,
    },
  });

  const salesDept = await prisma.department.create({
    data: {
      name: 'Sales',
      nameHe: 'מכירות',
      description: 'מחלקת המכירות - ניהול עסקאות, מו"מ',
      color: '#95E1D3',
      organizationId: organization.id,
    },
  });

  console.log('✅ Created departments: שיווק, שירות לקוחות, מכירות');

  // Create Marketing Manager
  const marketingManager = await prisma.user.create({
    data: {
      email: 'marketing@uzoshop.com',
      username: 'marketing_manager',
      password: await bcrypt.hash('manager123', 10),
      firstName: 'שרה',
      lastName: 'כהן',
      role: 'DEPARTMENT_MANAGER',
      isActive: true,
      organizationId: organization.id,
      departmentId: marketingDept.id,
    },
  });

  // Update Marketing Department with manager
  await prisma.department.update({
    where: { id: marketingDept.id },
    data: { managerId: marketingManager.id },
  });

  // Create Customer Service Manager
  const csManager = await prisma.user.create({
    data: {
      email: 'cs@uzoshop.com',
      username: 'cs_manager',
      password: await bcrypt.hash('manager123', 10),
      firstName: 'דוד',
      lastName: 'לוי',
      role: 'DEPARTMENT_MANAGER',
      isActive: true,
      organizationId: organization.id,
      departmentId: customerServiceDept.id,
    },
  });

  await prisma.department.update({
    where: { id: customerServiceDept.id },
    data: { managerId: csManager.id },
  });

  console.log('✅ Created managers for departments');

  // Create Employees
  const marketingEmployee1 = await prisma.user.create({
    data: {
      email: 'noa@uzoshop.com',
      username: 'noa',
      password: await bcrypt.hash('employee123', 10),
      firstName: 'נועה',
      lastName: 'אברהם',
      role: 'EMPLOYEE',
      isActive: true,
      organizationId: organization.id,
      departmentId: marketingDept.id,
    },
  });

  const marketingEmployee2 = await prisma.user.create({
    data: {
      email: 'yossi@uzoshop.com',
      username: 'yossi',
      password: await bcrypt.hash('employee123', 10),
      firstName: 'יוסי',
      lastName: 'מזרחי',
      role: 'EMPLOYEE',
      isActive: true,
      organizationId: organization.id,
      departmentId: marketingDept.id,
    },
  });

  const csEmployee1 = await prisma.user.create({
    data: {
      email: 'maya@uzoshop.com',
      username: 'maya',
      password: await bcrypt.hash('employee123', 10),
      firstName: 'מאיה',
      lastName: 'חן',
      role: 'EMPLOYEE',
      isActive: true,
      organizationId: organization.id,
      departmentId: customerServiceDept.id,
    },
  });

  const csEmployee2 = await prisma.user.create({
    data: {
      email: 'eli@uzoshop.com',
      username: 'eli',
      password: await bcrypt.hash('employee123', 10),
      firstName: 'אלי',
      lastName: 'שמש',
      role: 'EMPLOYEE',
      isActive: true,
      organizationId: organization.id,
      departmentId: customerServiceDept.id,
    },
  });

  console.log('✅ Created 4 employees');

  // Create Marketing Board
  const marketingBoard = await prisma.board.create({
    data: {
      title: 'Marketing Campaigns 2024',
      titleHe: 'קמפיינים שיווקיים 2024',
      description: 'לוח לניהול קמפיינים שיווקיים וקריאייטיבים',
      departmentId: marketingDept.id,
      createdById: marketingManager.id,
    },
  });

  // Create columns for marketing board
  const todoColumn = await prisma.column.create({
    data: {
      title: 'To Do',
      titleHe: 'לעשות',
      order: 0,
      color: '#E5E7EB',
      boardId: marketingBoard.id,
    },
  });

  const inProgressColumn = await prisma.column.create({
    data: {
      title: 'In Progress',
      titleHe: 'בביצוע',
      order: 1,
      color: '#DBEAFE',
      boardId: marketingBoard.id,
    },
  });

  const reviewColumn = await prisma.column.create({
    data: {
      title: 'Review',
      titleHe: 'בבדיקה',
      order: 2,
      color: '#FEF3C7',
      boardId: marketingBoard.id,
    },
  });

  const doneColumn = await prisma.column.create({
    data: {
      title: 'Done',
      titleHe: 'הושלם',
      order: 3,
      color: '#D1FAE5',
      boardId: marketingBoard.id,
    },
  });

  console.log('✅ Created marketing board with 4 columns');

  // Create sample cards
  await prisma.card.create({
    data: {
      title: 'Design Instagram Campaign',
      titleHe: 'עיצוב קמפיין אינסטגרם',
      description: 'ליצור 10 פוסטים לקמפיין אינסטגרם לחודש הקרוב',
      priority: 'HIGH',
      dueDate: new Date('2024-02-15'),
      boardId: marketingBoard.id,
      columnId: inProgressColumn.id,
      assigneeId: marketingEmployee1.id,
      createdById: marketingManager.id,
      order: 0,
      tags: 'אינסטגרם,קריאייטיב,דיגיטל',
    },
  });

  await prisma.card.create({
    data: {
      title: 'Create Video Ad',
      titleHe: 'יצירת סרטון פרסומת',
      description: 'סרטון פרסומת 30 שניות למוצר החדש',
      priority: 'URGENT',
      dueDate: new Date('2024-02-10'),
      boardId: marketingBoard.id,
      columnId: todoColumn.id,
      assigneeId: marketingEmployee2.id,
      createdById: marketingManager.id,
      order: 0,
      tags: 'וידאו,פרסום',
    },
  });

  await prisma.card.create({
    data: {
      title: 'Write Blog Post',
      titleHe: 'כתיבת פוסט לבלוג',
      description: 'מאמר על טרנדים בתחום האי-קומרס',
      priority: 'MEDIUM',
      boardId: marketingBoard.id,
      columnId: todoColumn.id,
      assigneeId: marketingEmployee1.id,
      createdById: marketingManager.id,
      order: 1,
      tags: 'תוכן,בלוג',
    },
  });

  // Create Customer Service Board
  const csBoard = await prisma.board.create({
    data: {
      title: 'Customer Issues',
      titleHe: 'פניות שירות לקוחות',
      description: 'מעקב אחר פניות לקוחות',
      departmentId: customerServiceDept.id,
      createdById: csManager.id,
    },
  });

  // Create columns for CS board
  const newColumn = await prisma.column.create({
    data: {
      title: 'New',
      titleHe: 'חדש',
      order: 0,
      color: '#FEE2E2',
      boardId: csBoard.id,
    },
  });

  const handlingColumn = await prisma.column.create({
    data: {
      title: 'Handling',
      titleHe: 'בטיפול',
      order: 1,
      color: '#DBEAFE',
      boardId: csBoard.id,
    },
  });

  const resolvedColumn = await prisma.column.create({
    data: {
      title: 'Resolved',
      titleHe: 'טופל',
      order: 2,
      color: '#D1FAE5',
      boardId: csBoard.id,
    },
  });

  console.log('✅ Created customer service board');

  await prisma.card.create({
    data: {
      title: 'Product Return Request',
      titleHe: 'בקשת החזר מוצר',
      description: 'לקוח מבקש להחזיר מוצר - מספר הזמנה 12345',
      priority: 'HIGH',
      boardId: csBoard.id,
      columnId: handlingColumn.id,
      assigneeId: csEmployee1.id,
      createdById: csManager.id,
      order: 0,
      tags: 'החזר,דחוף',
    },
  });

  await prisma.card.create({
    data: {
      title: 'Delivery Delay Inquiry',
      titleHe: 'פניה בנושא עיכוב במשלוח',
      description: 'לקוח מתלונן על עיכוב במשלוח - לבדוק עם חברת השילוח',
      priority: 'MEDIUM',
      boardId: csBoard.id,
      columnId: newColumn.id,
      assigneeId: csEmployee2.id,
      createdById: csManager.id,
      order: 0,
      tags: 'משלוח',
    },
  });

  console.log('✅ Created sample cards');

  console.log('\n🎉 Seed completed successfully!\n');
  console.log('📧 Login credentials:');
  console.log('   Super Admin:');
  console.log('     Email: admin@uzoshop.com');
  console.log('     Password: admin123');
  console.log('   Marketing Manager:');
  console.log('     Email: marketing@uzoshop.com');
  console.log('     Password: manager123');
  console.log('   CS Manager:');
  console.log('     Email: cs@uzoshop.com');
  console.log('     Password: manager123');
  console.log('   Employees:');
  console.log('     Email: noa@uzoshop.com / Password: employee123');
  console.log('     Email: maya@uzoshop.com / Password: employee123');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
