// Simulated PostgreSQL Database & Node.js REST API Service
// Stores data in localStorage to persist across reloads, simulating a live deployed backend.

export interface Course {
  id: string;
  name: string;
  category: 'Engineering' | 'Medical' | 'Management' | 'Science' | 'Law';
  duration: string;
  fees: number; // annual in INR
  feesDisplay: string;
  eligibility: string;
  cutoffRank: {
    JEE?: number;
    NEET?: number;
    GATE?: number;
    CAT?: number;
  };
}

export interface Review {
  id: string;
  collegeId: string;
  author: string;
  rating: number;
  year: string;
  courseName: string;
  summary: string;
  pros: string;
  cons: string;
  date: string;
}

export interface College {
  id: string;
  name: string;
  code: string;
  location: string; // City, State
  city: string;
  state: string;
  established: number;
  type: 'Public' | 'Private';
  rating: number;
  reviewCount: number;
  fees: number; // Representative annual fees
  feesDisplay: string;
  placementPercent: number;
  avgPackage: string;
  highestPackage: string;
  topRecruiters: string[];
  courses: Course[];
  basicInfo: string;
  campusSize: string;
  image: string;
  accreditation: string;
}

export interface Question {
  id: string;
  author: string;
  title: string;
  description: string;
  collegeTag?: string; // Optional college code or name
  category: 'Admissions' | 'Placements' | 'Cutoffs' | 'Campus Life' | 'Hostel' | 'General';
  upvotes: number;
  date: string;
  answersCount: number;
}

export interface Answer {
  id: string;
  questionId: string;
  author: string;
  content: string;
  upvotes: number;
  date: string;
  isVerifiedExpert?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Student' | 'Aspirant' | 'Counselor';
  examPrep: string;
  targetYear: number;
}

export interface SavedComparison {
  id: string;
  title: string;
  collegeIds: string[];
  date: string;
}

// Default Seed Data
const INITIAL_COLLEGES: College[] = [
  {
    id: 'col-1',
    name: 'Indian Institute of Technology (IIT), Bombay',
    code: 'IITB',
    location: 'Mumbai, Maharashtra',
    city: 'Mumbai',
    state: 'Maharashtra',
    established: 1958,
    type: 'Public',
    rating: 4.9,
    reviewCount: 428,
    fees: 230000,
    feesDisplay: '₹2.30 Lakhs / yr',
    placementPercent: 96,
    avgPackage: '₹21.8 Lakhs',
    highestPackage: '₹1.80 Crore',
    topRecruiters: ['Microsoft', 'Google', 'Apple', 'Rubrik', 'Qualcomm', 'Morgan Stanley'],
    basicInfo: 'IIT Bombay is recognized worldwide as a leader in the field of engineering education and research. Reputed for the outstanding calibre of students graduating from its undergraduate and postgraduate programmes.',
    campusSize: '550 Acres',
    accreditation: 'AICTE, UGC Approved | NIRF Rank #3',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c1', name: 'B.Tech Computer Science & Engineering', category: 'Engineering', duration: '4 Years', fees: 230000, feesDisplay: '₹2.30 Lakhs/yr', eligibility: '10+2 with 75% + JEE Advanced', cutoffRank: { JEE: 65 } },
      { id: 'c2', name: 'B.Tech Electrical Engineering', category: 'Engineering', duration: '4 Years', fees: 230000, feesDisplay: '₹2.30 Lakhs/yr', eligibility: '10+2 with 75% + JEE Advanced', cutoffRank: { JEE: 420 } },
      { id: 'c3', name: 'B.Tech Mechanical Engineering', category: 'Engineering', duration: '4 Years', fees: 230000, feesDisplay: '₹2.30 Lakhs/yr', eligibility: '10+2 with 75% + JEE Advanced', cutoffRank: { JEE: 1250 } },
      { id: 'c4', name: 'M.Tech Artificial Intelligence', category: 'Engineering', duration: '2 Years', fees: 120000, feesDisplay: '₹1.20 Lakhs/yr', eligibility: 'B.Tech + GATE', cutoffRank: { GATE: 120 } }
    ]
  },
  {
    id: 'col-2',
    name: 'Birla Institute of Technology and Science (BITS), Pilani',
    code: 'BITS',
    location: 'Pilani, Rajasthan',
    city: 'Pilani',
    state: 'Rajasthan',
    established: 1964,
    type: 'Private',
    rating: 4.8,
    reviewCount: 385,
    fees: 545000,
    feesDisplay: '₹5.45 Lakhs / yr',
    placementPercent: 94,
    avgPackage: '₹30.3 Lakhs',
    highestPackage: '₹60.7 Lakhs',
    topRecruiters: ['Amazon', 'BCG', 'Bain & Co', 'Google', 'Goldman Sachs', 'Nvidia'],
    basicInfo: 'BITS Pilani is India’s leading premier private technological university, known for its merit-based admissions, zero reservation policy, and flexible academic curriculum including Practice School internships.',
    campusSize: '328 Acres',
    accreditation: 'NAAC A Grade | UGC Approved | NIRF Rank #20',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c5', name: 'B.E. Computer Science', category: 'Engineering', duration: '4 Years', fees: 545000, feesDisplay: '₹5.45 Lakhs/yr', eligibility: '10+2 with 75% in PCM + BITSAT', cutoffRank: { JEE: 3000 } }, // simulated equivalent
      { id: 'c6', name: 'B.E. Electronics & Instrumentation', category: 'Engineering', duration: '4 Years', fees: 545000, feesDisplay: '₹5.45 Lakhs/yr', eligibility: '10+2 with 75% in PCM + BITSAT', cutoffRank: { JEE: 8500 } },
      { id: 'c7', name: 'MBA in Business Analytics', category: 'Management', duration: '2 Years', fees: 620000, feesDisplay: '₹6.20 Lakhs/yr', eligibility: 'Graduation + CAT/XAT', cutoffRank: { CAT: 85 } }
    ]
  },
  {
    id: 'col-3',
    name: 'Indian Institute of Technology (IIT), Delhi',
    code: 'IITD',
    location: 'New Delhi, Delhi NCR',
    city: 'New Delhi',
    state: 'Delhi NCR',
    established: 1961,
    type: 'Public',
    rating: 4.9,
    reviewCount: 410,
    fees: 225000,
    feesDisplay: '₹2.25 Lakhs / yr',
    placementPercent: 95,
    avgPackage: '₹20.5 Lakhs',
    highestPackage: '₹2.00 Crore',
    topRecruiters: ['Jane Street', 'Tower Research', 'NK Securities', 'Microsoft', 'Bain & Co'],
    basicInfo: 'IIT Delhi is a prominent public technical and research university located in Hauz Khas. It offers exceptional faculty, world-class labs, and a vibrant entrepreneurial startup ecosystem.',
    campusSize: '325 Acres',
    accreditation: 'AICTE Approved | NIRF Rank #2',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c8', name: 'B.Tech Computer Science & Engineering', category: 'Engineering', duration: '4 Years', fees: 225000, feesDisplay: '₹2.25 Lakhs/yr', eligibility: '10+2 with 75% + JEE Advanced', cutoffRank: { JEE: 105 } },
      { id: 'c9', name: 'B.Tech Mathematics & Computing', category: 'Engineering', duration: '4 Years', fees: 225000, feesDisplay: '₹2.25 Lakhs/yr', eligibility: '10+2 with 75% + JEE Advanced', cutoffRank: { JEE: 310 } },
      { id: 'c10', name: 'B.Tech Biochemical Engineering', category: 'Engineering', duration: '4 Years', fees: 225000, feesDisplay: '₹2.25 Lakhs/yr', eligibility: '10+2 with 75% + JEE Advanced', cutoffRank: { JEE: 3800 } }
    ]
  },
  {
    id: 'col-4',
    name: 'Vellore Institute of Technology (VIT)',
    code: 'VIT',
    location: 'Vellore, Tamil Nadu',
    city: 'Vellore',
    state: 'Tamil Nadu',
    established: 1984,
    type: 'Private',
    rating: 4.2,
    reviewCount: 520,
    fees: 198000,
    feesDisplay: '₹1.98 Lakhs / yr',
    placementPercent: 90,
    avgPackage: '₹9.2 Lakhs',
    highestPackage: '₹1.02 Crore',
    topRecruiters: ['TCS', 'Infosys', 'Cognizant', 'Wipro', 'Intel', 'Amazon', 'DE Shaw'],
    basicInfo: 'VIT Vellore provides quality higher education on par with international standards. It currently offers 64 Undergraduate, 35 Postgraduate, 16 Integrated, 2 Research and 2 M.Tech Industrial Programmes.',
    campusSize: '372 Acres',
    accreditation: 'NAAC A++ Grade | UGC Approved | NIRF Rank #11',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c11', name: 'B.Tech Computer Science & Engineering', category: 'Engineering', duration: '4 Years', fees: 198000, feesDisplay: '₹1.98 Lakhs/yr', eligibility: '10+2 with 60% + VITEEE', cutoffRank: { JEE: 25000 } },
      { id: 'c12', name: 'B.Tech Information Technology', category: 'Engineering', duration: '4 Years', fees: 198000, feesDisplay: '₹1.98 Lakhs/yr', eligibility: '10+2 with 60% + VITEEE', cutoffRank: { JEE: 35000 } },
      { id: 'c13', name: 'B.Tech Biotechnology', category: 'Engineering', duration: '4 Years', fees: 195000, feesDisplay: '₹1.95 Lakhs/yr', eligibility: '10+2 PCB/PCM + VITEEE', cutoffRank: { NEET: 45000 } }
    ]
  },
  {
    id: 'col-5',
    name: 'All India Institute of Medical Sciences (AIIMS)',
    code: 'AIIMS',
    location: 'New Delhi, Delhi NCR',
    city: 'New Delhi',
    state: 'Delhi NCR',
    established: 1956,
    type: 'Public',
    rating: 5.0,
    reviewCount: 310,
    fees: 5856, // extremely low public fees
    feesDisplay: '₹5,856 / yr',
    placementPercent: 99,
    avgPackage: '₹18.0 Lakhs',
    highestPackage: '₹45.0 Lakhs',
    topRecruiters: ['AIIMS Hospitals', 'Fortis Healthcare', 'Apollo Hospitals', 'Max Healthcare', 'ICMR'],
    basicInfo: 'AIIMS New Delhi is a medical college and medical research public university. Operating autonomously under the Ministry of Health and Family Welfare, it is ranked #1 for medicine in India.',
    campusSize: '215 Acres',
    accreditation: 'NMC Approved | NIRF Rank #1 (Medical)',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c14', name: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)', category: 'Medical', duration: '5.5 Years', fees: 5856, feesDisplay: '₹5,856/yr', eligibility: '10+2 PCB with 60% + NEET UG', cutoffRank: { NEET: 55 } },
      { id: 'c15', name: 'B.Sc (Hons) Nursing', category: 'Medical', duration: '4 Years', fees: 3165, feesDisplay: '₹3,165/yr', eligibility: '10+2 PCB with 55%', cutoffRank: { NEET: 12000 } }
    ]
  },
  {
    id: 'col-6',
    name: 'Indian Institute of Management (IIM), Ahmedabad',
    code: 'IIMA',
    location: 'Ahmedabad, Gujarat',
    city: 'Ahmedabad',
    state: 'Gujarat',
    established: 1961,
    type: 'Public',
    rating: 4.9,
    reviewCount: 290,
    fees: 1250000,
    feesDisplay: '₹12.50 Lakhs / yr',
    placementPercent: 100,
    avgPackage: '₹34.3 Lakhs',
    highestPackage: '₹1.15 Crore',
    topRecruiters: ['McKinsey & Company', 'BCG', 'Bain & Co', 'Goldman Sachs', 'JP Morgan', 'HUL', 'Tata Administrative Services'],
    basicInfo: 'IIM Ahmedabad is a premier global management institute. It is known for its rigorous case-study method of teaching, iconic red-brick campus, and producing top corporate executives and entrepreneurs.',
    campusSize: '102 Acres',
    accreditation: 'EQUIS Approved | NIRF Rank #1 (Management)',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c16', name: 'Post Graduate Programme in Management (MBA)', category: 'Management', duration: '2 Years', fees: 1250000, feesDisplay: '₹12.50 Lakhs/yr', eligibility: 'Bachelor’s Degree with 50% + CAT', cutoffRank: { CAT: 99 } },
      { id: 'c17', name: 'PGP in Food and Agribusiness Management', category: 'Management', duration: '2 Years', fees: 1250000, feesDisplay: '₹12.50 Lakhs/yr', eligibility: 'Bachelor’s Degree + CAT', cutoffRank: { CAT: 92 } }
    ]
  },
  {
    id: 'col-7',
    name: 'Delhi Technological University (DTU)',
    code: 'DTU',
    location: 'New Delhi, Delhi NCR',
    city: 'New Delhi',
    state: 'Delhi NCR',
    established: 1941,
    type: 'Public',
    rating: 4.5,
    reviewCount: 340,
    fees: 219000,
    feesDisplay: '₹2.19 Lakhs / yr',
    placementPercent: 88,
    avgPackage: '₹15.4 Lakhs',
    highestPackage: '₹1.20 Crore',
    topRecruiters: ['Google', 'Apple', 'Uber', 'Amazon', 'Sprinklr', 'Samsung'],
    basicInfo: 'Formerly known as Delhi College of Engineering (DCE), DTU is one of India’s oldest engineering colleges. It has a stellar reputation for strong core engineering placements and tech societies.',
    campusSize: '164 Acres',
    accreditation: 'UGC, AICTE Approved | NIRF Rank #29',
    image: 'https://images.unsplash.com/photo-1569091791842-7cfb64e04797?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c18', name: 'B.Tech Computer Engineering', category: 'Engineering', duration: '4 Years', fees: 219000, feesDisplay: '₹2.19 Lakhs/yr', eligibility: '10+2 with 60% + JEE Main (JAC Delhi)', cutoffRank: { JEE: 4500 } },
      { id: 'c19', name: 'B.Tech Software Engineering', category: 'Engineering', duration: '4 Years', fees: 219000, feesDisplay: '₹2.19 Lakhs/yr', eligibility: '10+2 with 60% + JEE Main', cutoffRank: { JEE: 6800 } },
      { id: 'c20', name: 'B.Tech Mechanical Engineering', category: 'Engineering', duration: '4 Years', fees: 219000, feesDisplay: '₹2.19 Lakhs/yr', eligibility: '10+2 with 60% + JEE Main', cutoffRank: { JEE: 18500 } }
    ]
  },
  {
    id: 'col-8',
    name: 'Christian Medical College (CMC)',
    code: 'CMC',
    location: 'Vellore, Tamil Nadu',
    city: 'Vellore',
    state: 'Tamil Nadu',
    established: 1900,
    type: 'Private',
    rating: 4.8,
    reviewCount: 210,
    fees: 52830,
    feesDisplay: '₹52,830 / yr',
    placementPercent: 98,
    avgPackage: '₹12.5 Lakhs',
    highestPackage: '₹30.0 Lakhs',
    topRecruiters: ['CMC Hospital', 'Mission Hospitals', 'Manipal Hospitals', 'Apollo'],
    basicInfo: 'CMC Vellore is a private, Christian community-run medical school, hospital and research institute. It is known for its highly subsidized fee structure, dedicated patient care, and world-class medical training.',
    campusSize: '200 Acres',
    accreditation: 'NMC Approved | NIRF Rank #3 (Medical)',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c21', name: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)', category: 'Medical', duration: '5.5 Years', fees: 52830, feesDisplay: '₹52,830/yr', eligibility: '10+2 PCB with 50% + NEET UG', cutoffRank: { NEET: 250 } }
    ]
  },
  {
    id: 'col-9',
    name: 'Indian Institute of Management (IIM), Bangalore',
    code: 'IIMB',
    location: 'Bengaluru, Karnataka',
    city: 'Bengaluru',
    state: 'Karnataka',
    established: 1973,
    type: 'Public',
    rating: 4.9,
    reviewCount: 275,
    fees: 1225000,
    feesDisplay: '₹12.25 Lakhs / yr',
    placementPercent: 100,
    avgPackage: '₹35.2 Lakhs',
    highestPackage: '₹1.10 Crore',
    topRecruiters: ['BCG', 'Bain & Co', 'McKinsey', 'Accenture Strategy', 'Goldman Sachs', 'Amazon'],
    basicInfo: 'IIM Bangalore is celebrated for its lush green stone-architecture campus and strong focus on strategy, technology management, and public policy. Located in India’s Silicon Valley.',
    campusSize: '100 Acres',
    accreditation: 'EQUIS Approved | NIRF Rank #2 (Management)',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c22', name: 'MBA (Post Graduate Programme in Management)', category: 'Management', duration: '2 Years', fees: 1225000, feesDisplay: '₹12.25 Lakhs/yr', eligibility: 'Bachelor’s Degree + CAT', cutoffRank: { CAT: 99 } }
    ]
  },
  {
    id: 'col-10',
    name: 'SRM Institute of Science and Technology',
    code: 'SRM',
    location: 'Chennai, Tamil Nadu',
    city: 'Chennai',
    state: 'Tamil Nadu',
    established: 1985,
    type: 'Private',
    rating: 4.1,
    reviewCount: 460,
    fees: 250000,
    feesDisplay: '₹2.50 Lakhs / yr',
    placementPercent: 85,
    avgPackage: '₹7.5 Lakhs',
    highestPackage: '₹52.0 Lakhs',
    topRecruiters: ['Cognizant', 'TCS', 'Wipro', 'Infosys', 'Amazon', 'L&T'],
    basicInfo: 'SRM Institute of Science and Technology (formerly SRM University) is one of the top ranking private universities in India with over 52,000 full time students and more than 3,200 faculty across all the campuses.',
    campusSize: '250 Acres',
    accreditation: 'NAAC A++ Grade | UGC Approved | NIRF Rank #18',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c23', name: 'B.Tech Computer Science & Engineering', category: 'Engineering', duration: '4 Years', fees: 250000, feesDisplay: '₹2.50 Lakhs/yr', eligibility: '10+2 with 60% + SRMJEEE', cutoffRank: { JEE: 55000 } },
      { id: 'c24', name: 'B.Tech Electronics & Communication', category: 'Engineering', duration: '4 Years', fees: 250000, feesDisplay: '₹2.50 Lakhs/yr', eligibility: '10+2 with 60% + SRMJEEE', cutoffRank: { JEE: 75000 } }
    ]
  },
  {
    id: 'col-11',
    name: 'National Institute of Technology (NIT), Trichy',
    code: 'NITT',
    location: 'Tiruchirappalli, Tamil Nadu',
    city: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    established: 1964,
    type: 'Public',
    rating: 4.7,
    reviewCount: 320,
    fees: 178000,
    feesDisplay: '₹1.78 Lakhs / yr',
    placementPercent: 92,
    avgPackage: '₹17.2 Lakhs',
    highestPackage: '₹72.0 Lakhs',
    topRecruiters: ['Google', 'Oracle', 'Morgan Stanley', 'Samsung', 'Qualcomm', 'ITC'],
    basicInfo: 'NIT Trichy is the crown jewel of the NIT system in India. It consistently secures top rankings among all NITs and offers phenomenal return on investment with stellar core and software placements.',
    campusSize: '800 Acres',
    accreditation: 'AICTE Approved | NIRF Rank #9',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c25', name: 'B.Tech Computer Science & Engineering', category: 'Engineering', duration: '4 Years', fees: 178000, feesDisplay: '₹1.78 Lakhs/yr', eligibility: '10+2 with 75% + JEE Main', cutoffRank: { JEE: 1200 } },
      { id: 'c26', name: 'B.Tech Electronics & Communication', category: 'Engineering', duration: '4 Years', fees: 178000, feesDisplay: '₹1.78 Lakhs/yr', eligibility: '10+2 with 75% + JEE Main', cutoffRank: { JEE: 3200 } },
      { id: 'c27', name: 'B.Tech Chemical Engineering', category: 'Engineering', duration: '4 Years', fees: 178000, feesDisplay: '₹1.78 Lakhs/yr', eligibility: '10+2 with 75% + JEE Main', cutoffRank: { JEE: 11500 } }
    ]
  },
  {
    id: 'col-12',
    name: 'Manipal Academy of Higher Education (MAHE)',
    code: 'MIT Manipal',
    location: 'Manipal, Karnataka',
    city: 'Manipal',
    state: 'Karnataka',
    established: 1953,
    type: 'Private',
    rating: 4.3,
    reviewCount: 390,
    fees: 335000,
    feesDisplay: '₹3.35 Lakhs / yr',
    placementPercent: 88,
    avgPackage: '₹12.5 Lakhs',
    highestPackage: '₹54.7 Lakhs',
    topRecruiters: ['Microsoft', 'Amazon', 'Cloudera', 'Fractal Analytics', 'Deloitte', 'KPMG'],
    basicInfo: 'MAHE Manipal is synonymous with academic excellence and an incredibly diverse student life. It attracts students from over 60 countries and boasts modern infrastructure and research centers.',
    campusSize: '600 Acres',
    accreditation: 'NAAC A++ Grade | UGC Approved | NIRF Rank #6 (University)',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    courses: [
      { id: 'c28', name: 'B.Tech Computer Science & Engineering', category: 'Engineering', duration: '4 Years', fees: 335000, feesDisplay: '₹3.35 Lakhs/yr', eligibility: '10+2 with 50% + MET', cutoffRank: { JEE: 32000 } },
      { id: 'c29', name: 'B.Tech Aeronautical Engineering', category: 'Engineering', duration: '4 Years', fees: 335000, feesDisplay: '₹3.35 Lakhs/yr', eligibility: '10+2 with 50% + MET', cutoffRank: { JEE: 48000 } }
    ]
  }
];

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    collegeId: 'col-1',
    author: 'Rohan Sharma',
    rating: 5,
    year: 'Final Year B.Tech CSE',
    courseName: 'B.Tech Computer Science & Engineering',
    summary: 'Best Engineering Campus in India with unmatched coding culture',
    pros: 'Amazing peer group, top-notch professors, world class coding clubs, direct placements in FAANG and HFTs.',
    cons: 'Extremely competitive environment can sometimes cause stress. Mumbai monsoon can flood certain low-lying hostel pathways.',
    date: 'Jan 14, 2026'
  },
  {
    id: 'rev-2',
    collegeId: 'col-1',
    author: 'Ananya Deshmukh',
    rating: 4.8,
    year: 'Alumnus M.Tech AI',
    courseName: 'M.Tech Artificial Intelligence',
    summary: 'Exceptional research facilities and state-of-the-art AI labs',
    pros: 'Great industry tie-ups, excellent stipend, professors are leading AI researchers in the country.',
    cons: 'Hostel accommodation for PG students is slightly older compared to the newly built UG towers.',
    date: 'Dec 02, 2025'
  },
  {
    id: 'rev-3',
    collegeId: 'col-2',
    author: 'Vikram Aditya',
    rating: 5,
    year: '3rd Year B.E. CSE',
    courseName: 'B.E. Computer Science',
    summary: 'Zero attendance policy and Practice School make BITS Pilani unique',
    pros: 'Total academic freedom, excellent startup incubation (BITSian mafia), 6-month paid internships in top tech firms.',
    cons: 'Fees have been increasing steadily over the years, making it expensive for middle-class families without scholarships.',
    date: 'Feb 10, 2026'
  },
  {
    id: 'rev-4',
    collegeId: 'col-3',
    author: 'Sneha Gupta',
    rating: 5,
    year: '2nd Year B.Tech Maths & Computing',
    courseName: 'B.Tech Mathematics & Computing',
    summary: 'Unbeatable location in Delhi and elite quant finance placements',
    pros: 'Right in the heart of Delhi, excellent metro connectivity, phenomenal placements in algorithmic trading firms.',
    cons: 'Curriculum is extremely mathematically rigorous and tough to score a high CGPA.',
    date: 'Jan 28, 2026'
  },
  {
    id: 'rev-5',
    collegeId: 'col-4',
    author: 'Rahul Verma',
    rating: 4,
    year: 'Final Year B.Tech IT',
    courseName: 'B.Tech Information Technology',
    summary: 'Great infrastructure and massive placement drives',
    pros: 'Mass recruiters take hundreds of students, FFCS (Fully Flexible Credit System) lets you choose your own timetable and teachers.',
    cons: 'Strict hostel rules and curfews compared to IITs/BITS. High student intake leads to crowd during exams.',
    date: 'Feb 05, 2026'
  },
  {
    id: 'rev-6',
    collegeId: 'col-5',
    author: 'Dr. Aarav Mehta',
    rating: 5,
    year: 'Intern MBBS',
    courseName: 'MBBS',
    summary: 'The pinnacle of medical science education with negligible fees',
    pros: 'Best clinical exposure in South Asia, highly subsidized fees (almost free), unmatched reputation.',
    cons: 'Immense workload and patient rush in OPDs. Getting in requires cracking the top 50 rank in NEET.',
    date: 'Jan 20, 2026'
  },
  {
    id: 'rev-7',
    collegeId: 'col-6',
    author: 'Priya Rajan',
    rating: 5,
    year: 'Alumnus MBA',
    courseName: 'Post Graduate Programme in Management (MBA)',
    summary: 'Life-changing 2 years that groom you into a top-tier executive',
    pros: 'The legendary case-study methodology, stellar placements in MBB consulting and investment banking, incredible alumni network.',
    cons: 'Sleep deprivation during the first year is real. Rigorous academic pressure.',
    date: 'Nov 15, 2025'
  }
];

const INITIAL_QUESTIONS: Question[] = [
  {
    id: 'q-1',
    author: 'Aman Mathur (JEE Aspirant)',
    title: 'Should I choose IIT Bombay Electrical or IIT Delhi Computer Science?',
    description: 'I am expecting a rank around 100 in JEE Advanced. I am slightly inclined towards coding but IITB campus life is famous. What should I prioritize?',
    collegeTag: 'IITB / IITD',
    category: 'Admissions',
    upvotes: 34,
    date: '2 days ago',
    answersCount: 3
  },
  {
    id: 'q-2',
    author: 'Neha Iyer',
    title: 'How does the Practice School (PS) internship work at BITS Pilani?',
    description: 'I heard BITS provides two internships (PS-1 and PS-2). Do all students get paid stipends during PS-2, and does it convert to PPO?',
    collegeTag: 'BITS Pilani',
    category: 'Placements',
    upvotes: 28,
    date: '5 days ago',
    answersCount: 2
  },
  {
    id: 'q-3',
    author: 'Karan Johar',
    title: 'What is the safe NEET rank for AIIMS Delhi general category this year?',
    description: 'Given the intense competition and recent exam trends, what is the absolute cutoff rank expected for AIIMS New Delhi MBBS?',
    collegeTag: 'AIIMS Delhi',
    category: 'Cutoffs',
    upvotes: 19,
    date: '1 week ago',
    answersCount: 1
  },
  {
    id: 'q-4',
    author: 'Pooja Hegde',
    title: 'Is the fee difference between VIT Vellore Category 1 and Category 3 worth it?',
    description: 'I am getting CSE in Category 3 at VIT Vellore. Will my placement opportunities be the same as Category 1 students?',
    collegeTag: 'VIT Vellore',
    category: 'Admissions',
    upvotes: 15,
    date: '1 week ago',
    answersCount: 2
  }
];

const INITIAL_ANSWERS: Answer[] = [
  {
    id: 'a-1',
    questionId: 'q-1',
    author: 'Prof. Alok Bansal (Career Counselor)',
    content: 'Both are phenomenal choices. However, if your primary interest lies in Computer Science and software engineering, IIT Delhi CSE is the absolute top tier. You will get direct exposure to high-frequency trading firms and top AI labs. Choose IITB Electrical only if you are open to core electronics or want the specific IITB ecosystem.',
    upvotes: 24,
    date: '1 day ago',
    isVerifiedExpert: true
  },
  {
    id: 'a-2',
    questionId: 'q-1',
    author: 'Siddharth (IITB Alumnus)',
    content: 'I took IITB Electrical over IITD CSE 4 years ago. Many of us in Electrical ended up coding and getting placed in software roles anyway. But if you are 100% sure about CSE, take IIT Delhi to avoid studying heavy electrical machines and power systems.',
    upvotes: 12,
    date: '1 day ago'
  },
  {
    id: 'a-3',
    questionId: 'q-2',
    author: 'Raghav BITSian',
    content: 'Yes! PS-2 is a 6-month full-time internship in your final year. Almost 85% of tech companies pay a handsome stipend (ranging from ₹40k to ₹1.5 Lakhs per month). A very large fraction of students get Pre-Placement Offers (PPOs) directly from their PS-2 station.',
    upvotes: 18,
    date: '4 days ago',
    isVerifiedExpert: true
  }
];

const DEFAULT_USER: User = {
  id: 'usr-101',
  name: 'Aryan Kumar',
  email: 'aryan.aspirant@gmail.com',
  role: 'Student',
  examPrep: 'JEE Main & Advanced',
  targetYear: 2026
};

// Initialize DB in localStorage
const initDB = () => {
  if (!localStorage.getItem('edupulse_colleges')) {
    localStorage.setItem('edupulse_colleges', JSON.stringify(INITIAL_COLLEGES));
  }
  if (!localStorage.getItem('edupulse_reviews')) {
    localStorage.setItem('edupulse_reviews', JSON.stringify(INITIAL_REVIEWS));
  }
  if (!localStorage.getItem('edupulse_questions')) {
    localStorage.setItem('edupulse_questions', JSON.stringify(INITIAL_QUESTIONS));
  }
  if (!localStorage.getItem('edupulse_answers')) {
    localStorage.setItem('edupulse_answers', JSON.stringify(INITIAL_ANSWERS));
  }
  if (!localStorage.getItem('edupulse_user')) {
    localStorage.setItem('edupulse_user', JSON.stringify(DEFAULT_USER));
  }
  if (!localStorage.getItem('edupulse_saved_colleges')) {
    localStorage.setItem('edupulse_saved_colleges', JSON.stringify(['col-1', 'col-3'])); // pre-bookmark IITB & IITD
  }
  if (!localStorage.getItem('edupulse_saved_comparisons')) {
    const sampleComp: SavedComparison[] = [
      {
        id: 'comp-1',
        title: 'IIT Bombay vs IIT Delhi vs BITS Pilani',
        collegeIds: ['col-1', 'col-3', 'col-2'],
        date: 'Jan 10, 2026'
      }
    ];
    localStorage.setItem('edupulse_saved_comparisons', JSON.stringify(sampleComp));
  }
};

initDB();

// Helper to simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// REST API Service Simulation
export const api = {
  // 1. Colleges API
  getColleges: async ({
    search = '',
    location = '',
    courseCategory = '',
    maxFees = 0,
    page = 1,
    limit = 6
  }: {
    search?: string;
    location?: string;
    courseCategory?: string;
    maxFees?: number;
    page?: number;
    limit?: number;
  }) => {
    await delay(250);
    const raw: College[] = JSON.parse(localStorage.getItem('edupulse_colleges') || '[]');
    
    let filtered = raw.filter(c => {
      const matchSearch = search ? c.name.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase()) || c.location.toLowerCase().includes(search.toLowerCase()) : true;
      const matchLocation = location ? c.state.toLowerCase() === location.toLowerCase() || c.city.toLowerCase() === location.toLowerCase() : true;
      const matchCourse = courseCategory ? c.courses.some(cs => cs.category.toLowerCase() === courseCategory.toLowerCase()) : true;
      const matchFees = maxFees ? c.fees <= maxFees : true;
      return matchSearch && matchLocation && matchCourse && matchFees;
    });

    const total = filtered.length;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return {
      data: paginated,
      total,
      page,
      totalPages: Math.ceil(total / limit) || 1
    };
  },

  getCollegeById: async (id: string) => {
    await delay(150);
    const raw: College[] = JSON.parse(localStorage.getItem('edupulse_colleges') || '[]');
    const found = raw.find(c => c.id === id);
    if (!found) throw new Error('College not found');
    return found;
  },

  getCollegesByIds: async (ids: string[]) => {
    await delay(150);
    const raw: College[] = JSON.parse(localStorage.getItem('edupulse_colleges') || '[]');
    return raw.filter(c => ids.includes(c.id));
  },

  getAllCollegesRaw: async () => {
    const raw: College[] = JSON.parse(localStorage.getItem('edupulse_colleges') || '[]');
    return raw;
  },

  // 2. Reviews API
  getReviews: async (collegeId: string) => {
    await delay(200);
    const raw: Review[] = JSON.parse(localStorage.getItem('edupulse_reviews') || '[]');
    return raw.filter(r => r.collegeId === collegeId);
  },

  addReview: async (reviewData: Omit<Review, 'id' | 'date'>) => {
    await delay(300);
    const raw: Review[] = JSON.parse(localStorage.getItem('edupulse_reviews') || '[]');
    const newReview: Review = {
      ...reviewData,
      id: 'rev-' + (Date.now()),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    raw.unshift(newReview);
    localStorage.setItem('edupulse_reviews', JSON.stringify(raw));

    // Update college review count & rating average
    const colleges: College[] = JSON.parse(localStorage.getItem('edupulse_colleges') || '[]');
    const colIndex = colleges.findIndex(c => c.id === reviewData.collegeId);
    if (colIndex !== -1) {
      const col = colleges[colIndex];
      const colReviews = raw.filter(r => r.collegeId === col.id);
      const newAvg = colReviews.reduce((sum, r) => sum + r.rating, 0) / colReviews.length;
      colleges[colIndex] = {
        ...col,
        reviewCount: colReviews.length,
        rating: parseFloat(newAvg.toFixed(1))
      };
      localStorage.setItem('edupulse_colleges', JSON.stringify(colleges));
    }

    return newReview;
  },

  // 3. Q&A API
  getQuestions: async (tagFilter?: string) => {
    await delay(200);
    const raw: Question[] = JSON.parse(localStorage.getItem('edupulse_questions') || '[]');
    if (tagFilter) {
      return raw.filter(q => q.category.toLowerCase() === tagFilter.toLowerCase() || q.collegeTag?.toLowerCase().includes(tagFilter.toLowerCase()));
    }
    return raw;
  },

  getAnswers: async (questionId: string) => {
    await delay(150);
    const raw: Answer[] = JSON.parse(localStorage.getItem('edupulse_answers') || '[]');
    return raw.filter(a => a.questionId === questionId);
  },

  addQuestion: async (questionData: { title: string; description: string; category: Question['category']; collegeTag?: string; author: string }) => {
    await delay(300);
    const raw: Question[] = JSON.parse(localStorage.getItem('edupulse_questions') || '[]');
    const newQ: Question = {
      id: 'q-' + Date.now(),
      ...questionData,
      upvotes: 1,
      date: 'Just now',
      answersCount: 0
    };
    raw.unshift(newQ);
    localStorage.setItem('edupulse_questions', JSON.stringify(raw));
    return newQ;
  },

  addAnswer: async (answerData: { questionId: string; content: string; author: string; isVerifiedExpert?: boolean }) => {
    await delay(300);
    const rawAnswers: Answer[] = JSON.parse(localStorage.getItem('edupulse_answers') || '[]');
    const newA: Answer = {
      id: 'a-' + Date.now(),
      ...answerData,
      upvotes: 0,
      date: 'Just now'
    };
    rawAnswers.push(newA);
    localStorage.setItem('edupulse_answers', JSON.stringify(rawAnswers));

    // Update question answers count
    const rawQuestions: Question[] = JSON.parse(localStorage.getItem('edupulse_questions') || '[]');
    const qIndex = rawQuestions.findIndex(q => q.id === answerData.questionId);
    if (qIndex !== -1) {
      rawQuestions[qIndex].answersCount += 1;
      localStorage.setItem('edupulse_questions', JSON.stringify(rawQuestions));
    }

    return newA;
  },

  upvoteQuestion: async (questionId: string) => {
    const raw: Question[] = JSON.parse(localStorage.getItem('edupulse_questions') || '[]');
    const qIndex = raw.findIndex(q => q.id === questionId);
    if (qIndex !== -1) {
      raw[qIndex].upvotes += 1;
      localStorage.setItem('edupulse_questions', JSON.stringify(raw));
    }
    return raw[qIndex]?.upvotes;
  },

  // 4. Predictor Tool API
  predictColleges: async (exam: string, rank: number) => {
    await delay(400);
    const colleges: College[] = JSON.parse(localStorage.getItem('edupulse_colleges') || '[]');
    
    interface PredictedResult {
      college: College;
      matchedCourse: Course;
      chance: 'Good Chance' | 'Tough Competition' | 'Reach / Hard';
      cutoff: number;
    }

    const results: PredictedResult[] = [];

    colleges.forEach(col => {
      col.courses.forEach(course => {
        let cutoff = 0;
        if (exam === 'JEE' && course.cutoffRank.JEE) cutoff = course.cutoffRank.JEE;
        if (exam === 'NEET' && course.cutoffRank.NEET) cutoff = course.cutoffRank.NEET;
        if (exam === 'GATE' && course.cutoffRank.GATE) cutoff = course.cutoffRank.GATE;
        if (exam === 'CAT' && course.cutoffRank.CAT) cutoff = course.cutoffRank.CAT;

        if (cutoff > 0) {
          let chance: PredictedResult['chance'] = 'Reach / Hard';
          if (exam === 'CAT') {
            // CAT is percentile, so higher is better e.g. 99
            if (rank >= cutoff) chance = 'Good Chance';
            else if (rank >= cutoff - 3) chance = 'Tough Competition';
            else chance = 'Reach / Hard';
          } else {
            // Ranks: lower number is better
            if (rank <= cutoff * 0.85) chance = 'Good Chance';
            else if (rank <= cutoff * 1.25) chance = 'Tough Competition';
            else if (rank <= cutoff * 2.5) chance = 'Reach / Hard';
            else return; // too far off
          }

          results.push({
            college: col,
            matchedCourse: course,
            chance,
            cutoff
          });
        }
      });
    });

    // Sort by chance: Good -> Tough -> Reach
    const order = { 'Good Chance': 1, 'Tough Competition': 2, 'Reach / Hard': 3 };
    results.sort((a, b) => order[a.chance] - order[b.chance]);

    return results;
  },

  // 5. Auth & Saved Items API
  getUser: async () => {
    await delay(100);
    const userStr = localStorage.getItem('edupulse_user');
    if (!userStr) return DEFAULT_USER;
    return JSON.parse(userStr) as User;
  },

  updateUser: async (userData: Partial<User>) => {
    await delay(200);
    const current = await api.getUser();
    const updated = { ...current, ...userData };
    localStorage.setItem('edupulse_user', JSON.stringify(updated));
    return updated;
  },

  getSavedCollegeIds: async (): Promise<string[]> => {
    await delay(100);
    return JSON.parse(localStorage.getItem('edupulse_saved_colleges') || '[]');
  },

  toggleSaveCollege: async (collegeId: string) => {
    await delay(150);
    const saved: string[] = JSON.parse(localStorage.getItem('edupulse_saved_colleges') || '[]');
    const index = saved.indexOf(collegeId);
    if (index === -1) {
      saved.push(collegeId);
    } else {
      saved.splice(index, 1);
    }
    localStorage.setItem('edupulse_saved_colleges', JSON.stringify(saved));
    return saved;
  },

  getSavedComparisons: async (): Promise<SavedComparison[]> => {
    await delay(150);
    return JSON.parse(localStorage.getItem('edupulse_saved_comparisons') || '[]');
  },

  saveComparison: async (title: string, collegeIds: string[]) => {
    await delay(250);
    const saved: SavedComparison[] = JSON.parse(localStorage.getItem('edupulse_saved_comparisons') || '[]');
    const newComp: SavedComparison = {
      id: 'comp-' + Date.now(),
      title,
      collegeIds,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    saved.unshift(newComp);
    localStorage.setItem('edupulse_saved_comparisons', JSON.stringify(saved));
    return saved;
  },

  deleteSavedComparison: async (id: string) => {
    await delay(200);
    const saved: SavedComparison[] = JSON.parse(localStorage.getItem('edupulse_saved_comparisons') || '[]');
    const filtered = saved.filter(s => s.id !== id);
    localStorage.setItem('edupulse_saved_comparisons', JSON.stringify(filtered));
    return filtered;
  }
};
