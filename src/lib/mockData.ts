export interface MockCourse {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number;
  capacity: number;
  seatsTaken: number;
  startDate: string;
  schedule: string[];
  coverUrl: string;
  instructorName: string;
  instructorInitials: string;
  instructorRole: string;
  ratingAvg: number;
  ratingCount: number;
  tags: string[];
  curriculum: { title: string; lessons: string[] }[];
  reviews: {
    _id: string;
    studentName: string;
    rating: number;
    comment: string;
    createdAt: string;
  }[];
}

export const MOCK_COURSES: MockCourse[] = [
  {
    _id: 'cohort-1',
    title: 'Full-Stack Next.js & Express Bootcamp',
    slug: 'fullstack-nextjs-express-bootcamp',
    summary:
      'Build production web apps with TypeScript, MongoDB, and atomic transactions.',
    description:
      'A hands-on 8-week live cohort covering Next.js App Router, Express REST APIs, Zod validation, MongoDB atomic seat reservations, and SSLCommerz payment verification.',
    category: 'Web Development',
    level: 'Intermediate',
    price: 4500,
    capacity: 25,
    seatsTaken: 18,
    startDate: '2027-01-10',
    schedule: ['Mon 8:00 PM', 'Thu 8:00 PM'],
    coverUrl: '/courses/nextjs-express.jpg',
    instructorName: 'Tariq Hasan',
    instructorInitials: 'TH',
    instructorRole: 'Principal Full-Stack Engineer',
    ratingAvg: 4.9,
    ratingCount: 18,
    tags: ['Next.js', 'Express', 'TypeScript', 'MongoDB'],
    curriculum: [
      {
        title: 'Module 1: Foundations & API Architecture',
        lessons: [
          'Next.js 16 App Router & first-party proxy rewrites',
          'Express + TypeScript + Zod request validation',
          'Better Auth sessions & role-based middleware',
        ],
      },
      {
        title: 'Module 2: MongoDB Transactions & Concurrency',
        lessons: [
          'Indexing strategies & partial unique indexes',
          'Preventing overbooking with atomic findOneAndUpdate',
          '30-minute hold expiration without TTL data loss',
        ],
      },
      {
        title: 'Module 3: Payments & Production Deployment',
        lessons: [
          'SSLCommerz initiation & server-side val_id checks',
          'Idempotent IPN webhooks & refund_required handling',
          'Deploying to MongoDB Atlas, Render & Vercel',
        ],
      },
    ],
    reviews: [
      {
        _id: 'rev-1',
        studentName: 'Nadia Islam',
        rating: 5,
        comment:
          'The atomic transaction walkthrough alone made this worth it. Live code reviews kept me accountable every week.',
        createdAt: '2026-11-18',
      },
      {
        _id: 'rev-2',
        studentName: 'Rafiq Ahmed',
        rating: 5,
        comment:
          'Small batch size meant every question got answered in class. Shipped my full-stack project in week 7.',
        createdAt: '2026-11-24',
      },
    ],
  },
  {
    _id: 'cohort-2',
    title: 'System Design for Backend Engineers',
    slug: 'system-design-backend-engineers',
    summary:
      'Master caching, queues, transactions, and fault-tolerant APIs.',
    description:
      'Deep-dive live cohort for backend developers preparing to scale production APIs. Covers idempotency keys, rate limiting, database sharding, and resilient webhook processing.',
    category: 'Backend',
    level: 'Advanced',
    price: 5500,
    capacity: 20,
    seatsTaken: 15,
    startDate: '2027-01-17',
    schedule: ['Tue 9:00 PM', 'Sat 9:00 PM'],
    coverUrl: '/courses/system-design.jpg',
    instructorName: 'Tariq Hasan',
    instructorInitials: 'TH',
    instructorRole: 'Principal Full-Stack Engineer',
    ratingAvg: 4.8,
    ratingCount: 12,
    tags: ['System Design', 'Backend', 'Redis', 'APIs'],
    curriculum: [
      {
        title: 'Module 1: Reliability & Idempotency',
        lessons: [
          'Designing idempotent payment and webhook handlers',
          'Rate limiting, circuit breakers, and backpressure',
        ],
      },
      {
        title: 'Module 2: Data Modeling at Scale',
        lessons: [
          'Compound indexes, aggregations, and read replicas',
          'Queue-backed background jobs and retries',
        ],
      },
    ],
    reviews: [
      {
        _id: 'rev-3',
        studentName: 'Samiul Karim',
        rating: 5,
        comment:
          'Practical trade-offs instead of abstract textbook diagrams. Immediately applied idempotency patterns at work.',
        createdAt: '2026-11-12',
      },
    ],
  },
  {
    _id: 'cohort-3',
    title: 'UI Engineering with Tailwind CSS & Motion',
    slug: 'ui-engineering-tailwind-motion',
    summary:
      'Craft responsive, accessible interfaces with modern CSS and spring physics.',
    description:
      'Learn how to design and build crisp light-mode interfaces with Tailwind CSS v4, responsive layouts across 360px/768px/1280px, and accessible motion.',
    category: 'Design & UI',
    level: 'Beginner',
    price: 3000,
    capacity: 30,
    seatsTaken: 19,
    startDate: '2027-01-20',
    schedule: ['Wed 7:30 PM', 'Fri 7:30 PM'],
    coverUrl: '/courses/ui-motion.jpg',
    instructorName: 'Tariq Hasan',
    instructorInitials: 'TH',
    instructorRole: 'Principal Full-Stack Engineer',
    ratingAvg: 4.9,
    ratingCount: 22,
    tags: ['Tailwind v4', 'Motion', 'UI', 'Accessibility'],
    curriculum: [
      {
        title: 'Module 1: Design Tokens & Responsive Grids',
        lessons: [
          'Tailwind v4 theme tokens and typography hierarchy',
          'Building zero-overflow layouts for 360px, 768px, and 1280px',
        ],
      },
      {
        title: 'Module 2: Meaningful Motion',
        lessons: [
          'Spring physics, scroll-linked reveals, and layout transitions',
          'Respecting prefers-reduced-motion in production',
        ],
      },
    ],
    reviews: [
      {
        _id: 'rev-4',
        studentName: 'Farhana Chowdhury',
        rating: 5,
        comment:
          'Finally understood spacing, contrast, and subtle motion without cluttering the screen.',
        createdAt: '2026-11-29',
      },
    ],
  },
  {
    _id: 'cohort-4',
    title: 'Practical TypeScript & Zod for API Teams',
    slug: 'practical-typescript-zod-apis',
    summary:
      'Eliminate runtime bugs with end-to-end type safety across client and server.',
    description:
      'A focused 4-week cohort on strict TypeScript, Zod schema validation, discriminated unions, and typed React Query hooks.',
    category: 'Web Development',
    level: 'Beginner',
    price: 2500,
    capacity: 30,
    seatsTaken: 12,
    startDate: '2027-02-02',
    schedule: ['Sun 8:00 PM', 'Wed 8:00 PM'],
    coverUrl: '/courses/nextjs-express.jpg',
    instructorName: 'Nusrat Jahan',
    instructorInitials: 'NJ',
    instructorRole: 'Senior TypeScript Instructor',
    ratingAvg: 4.7,
    ratingCount: 9,
    tags: ['TypeScript', 'Zod', 'React Query'],
    curriculum: [
      {
        title: 'Module 1: Strict Type Systems',
        lessons: [
          'Narrowing, generics, and avoiding any',
          'Sharing Zod schemas between forms and Express routes',
        ],
      },
    ],
    reviews: [],
  },
];

export interface MockEnrollment {
  _id: string;
  courseId: string;
  courseTitle: string;
  courseSlug: string;
  amount: number;
  status: 'pending' | 'paid' | 'approved' | 'completed' | 'cancelled';
  code: string;
  startDate: string;
}

export const MOCK_STUDENT_ENROLLMENTS: MockEnrollment[] = [
  {
    _id: 'enr-101',
    courseId: 'cohort-1',
    courseTitle: 'Full-Stack Next.js & Express Bootcamp',
    courseSlug: 'fullstack-nextjs-express-bootcamp',
    amount: 4500,
    status: 'approved',
    code: '482915',
    startDate: '2027-01-10',
  },
  {
    _id: 'enr-102',
    courseId: 'cohort-3',
    courseTitle: 'UI Engineering with Tailwind CSS & Motion',
    courseSlug: 'ui-engineering-tailwind-motion',
    amount: 3000,
    status: 'pending',
    code: '739104',
    startDate: '2027-01-20',
  },
];

export interface MockPayment {
  _id: string;
  tranId: string;
  studentName: string;
  studentEmail: string;
  courseTitle: string;
  amount: number;
  status: 'valid' | 'initiated' | 'failed' | 'refund_required';
  createdAt: string;
}

export const MOCK_PAYMENTS: MockPayment[] = [
  {
    _id: 'pay-1',
    tranId: 'FB-20261220-8A4F',
    studentName: 'Amina Rahman',
    studentEmail: 'student@firstbench.dev',
    courseTitle: 'Full-Stack Next.js & Express Bootcamp',
    amount: 4500,
    status: 'valid',
    createdAt: '2026-12-20',
  },
  {
    _id: 'pay-2',
    tranId: 'FB-20261221-3C19',
    studentName: 'Rafiq Ahmed',
    studentEmail: 'rafiq@example.com',
    courseTitle: 'System Design for Backend Engineers',
    amount: 5500,
    status: 'valid',
    createdAt: '2026-12-21',
  },
];

export interface MockUserRow {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  isBlocked: boolean;
}

export const MOCK_USERS: MockUserRow[] = [
  {
    _id: 'u-1',
    name: 'Amina Rahman',
    email: 'student@firstbench.dev',
    role: 'student',
    isBlocked: false,
  },
  {
    _id: 'u-2',
    name: 'Tariq Hasan',
    email: 'instructor@firstbench.dev',
    role: 'instructor',
    isBlocked: false,
  },
  {
    _id: 'u-3',
    name: 'First Bench Admin',
    email: 'admin@firstbench.dev',
    role: 'admin',
    isBlocked: false,
  },
];
