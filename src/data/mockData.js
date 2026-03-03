// Mock data for Simplify3x HR Portal

export const employees = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Senior Product Manager",
    department: "Product",
    email: "sarah.johnson@simplify3x.com",
    profileImage: "https://i.pravatar.cc/150?img=1",
    birthday: "2026-03-02",
    joinDate: "2021-03-02",
    skills: ["Product Strategy", "Agile", "User Research"]
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Lead Software Engineer",
    department: "Engineering",
    email: "michael.chen@simplify3x.com",
    profileImage: "https://i.pravatar.cc/150?img=13",
    birthday: "2026-03-15",
    joinDate: "2020-06-10",
    skills: ["React", "Node.js", "AWS"]
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "UX Design Lead",
    department: "Design",
    email: "emily.rodriguez@simplify3x.com",
    profileImage: "https://i.pravatar.cc/150?img=5",
    birthday: "2026-03-02",
    joinDate: "2019-08-15",
    skills: ["UI/UX", "Figma", "Design Systems"]
  },
  {
    id: 4,
    name: "David Thompson",
    role: "DevOps Engineer",
    department: "Engineering",
    email: "david.thompson@simplify3x.com",
    profileImage: "https://i.pravatar.cc/150?img=12",
    birthday: "2026-03-20",
    joinDate: "2022-01-10",
    skills: ["Kubernetes", "CI/CD", "Docker"]
  },
  {
    id: 5,
    name: "Priya Sharma",
    role: "HR Manager",
    department: "Human Resources",
    email: "priya.sharma@simplify3x.com",
    profileImage: "https://i.pravatar.cc/150?img=9",
    birthday: "2026-03-08",
    joinDate: "2020-09-01",
    skills: ["Talent Management", "Culture Building", "Employee Relations"]
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Marketing Director",
    department: "Marketing",
    email: "james.wilson@simplify3x.com",
    profileImage: "https://i.pravatar.cc/150?img=15",
    birthday: "2026-03-25",
    joinDate: "2018-04-20",
    skills: ["Digital Marketing", "Brand Strategy", "Analytics"]
  },
  {
    id: 7,
    name: "Lisa Anderson",
    role: "QA Lead",
    department: "Engineering",
    email: "lisa.anderson@simplify3x.com",
    profileImage: "https://i.pravatar.cc/150?img=10",
    birthday: "2026-03-12",
    joinDate: "2021-07-15",
    skills: ["Test Automation", "Quality Assurance", "Selenium"]
  },
  {
    id: 8,
    name: "Robert Kim",
    role: "Data Scientist",
    department: "Analytics",
    email: "robert.kim@simplify3x.com",
    profileImage: "https://i.pravatar.cc/150?img=14",
    birthday: "2026-03-18",
    joinDate: "2022-02-28",
    skills: ["Machine Learning", "Python", "Data Visualization"]
  }
];

export const achievements = [
  {
    id: 1,
    employeeId: 3,
    title: "Employee of the Month",
    description: "Outstanding leadership in redesigning the company's design system, resulting in 40% faster development cycles.",
    date: "2026-03-01",
    badge: "star",
    category: "excellence"
  },
  {
    id: 2,
    employeeId: 2,
    title: "Innovation Award",
    description: "Developed an automated testing framework that reduced bug detection time by 60%.",
    date: "2026-02-25",
    badge: "lightbulb",
    category: "innovation"
  },
  {
    id: 3,
    employeeId: 6,
    title: "Marketing Campaign Success",
    description: "Led Q1 campaign that increased customer engagement by 85% and generated 200+ qualified leads.",
    date: "2026-02-20",
    badge: "trophy",
    category: "achievement"
  },
  {
    id: 4,
    employeeId: 4,
    title: "Infrastructure Excellence",
    description: "Implemented new CI/CD pipeline reducing deployment time from 2 hours to 15 minutes.",
    date: "2026-02-15",
    badge: "award",
    category: "excellence"
  },
  {
    id: 5,
    employeeId: 1,
    title: "Product Launch Success",
    description: "Successfully launched 3 major features ahead of schedule with 98% customer satisfaction.",
    date: "2026-02-10",
    badge: "rocket",
    category: "achievement"
  }
];

export const announcements = [
  {
    id: 1,
    title: "Q1 All-Hands Meeting - March 15th",
    description: "Join us for our quarterly all-hands meeting where we'll share company updates, celebrate wins, and discuss our roadmap. Virtual attendance available.",
    postedBy: "Leadership Team",
    date: "2026-03-01",
    category: "Event",
    isPinned: true
  },
  {
    id: 2,
    title: "New Remote Work Policy Update",
    description: "We've updated our remote work policy to offer more flexibility. All employees can now work remotely up to 3 days per week. Check the Policy Hub for details.",
    postedBy: "HR Team",
    date: "2026-02-28",
    category: "Policy",
    isPinned: true
  },
  {
    id: 3,
    title: "Team Building Event - Virtual Escape Room",
    description: "Save the date! March 22nd at 3 PM - Join us for a fun virtual escape room challenge. Great prizes for winning teams!",
    postedBy: "Culture Committee",
    date: "2026-02-27",
    category: "Event",
    isPinned: false
  },
  {
    id: 4,
    title: "Wellness Wednesday Initiative Launch",
    description: "Starting this month, every Wednesday will feature wellness activities including yoga sessions, meditation breaks, and health talks.",
    postedBy: "HR Team",
    date: "2026-02-25",
    category: "General",
    isPinned: false
  },
  {
    id: 5,
    title: "Security Training Mandatory for All Employees",
    description: "Please complete the cybersecurity training module by March 10th. Access through the learning portal.",
    postedBy: "IT Security",
    date: "2026-02-20",
    category: "Urgent",
    isPinned: false
  }
];

export const policies = [
  {
    id: 1,
    title: "Remote Work Policy",
    category: "Remote Work",
    lastUpdated: "2026-02-28",
    description: "Guidelines for remote work arrangements, equipment, communication expectations, and work hours.",
    sections: [
      "Eligibility for remote work",
      "Work schedule requirements",
      "Communication protocols",
      "Equipment and technology",
      "Security requirements"
    ]
  },
  {
    id: 2,
    title: "Leave and Time Off Policy",
    category: "Leave & Attendance",
    lastUpdated: "2026-01-15",
    description: "Comprehensive policy covering vacation days, sick leave, parental leave, and other time-off benefits.",
    sections: [
      "Annual leave entitlement",
      "Sick leave guidelines",
      "Parental leave policy",
      "Public holidays",
      "Leave application process"
    ]
  },
  {
    id: 3,
    title: "Code of Conduct",
    category: "Code of Conduct",
    lastUpdated: "2026-01-01",
    description: "Our core values, expected behaviors, and professional standards for all employees.",
    sections: [
      "Core values",
      "Professional behavior",
      "Respect and inclusion",
      "Conflict of interest",
      "Reporting violations"
    ]
  },
  {
    id: 4,
    title: "Information Security Policy",
    category: "IT & Security",
    lastUpdated: "2026-02-01",
    description: "Data protection, password management, and cybersecurity best practices.",
    sections: [
      "Password requirements",
      "Data classification",
      "Acceptable use policy",
      "Incident reporting",
      "BYOD guidelines"
    ]
  },
  {
    id: 5,
    title: "Health and Wellness Benefits",
    category: "Benefits",
    lastUpdated: "2026-01-10",
    description: "Overview of health insurance, wellness programs, mental health support, and fitness benefits.",
    sections: [
      "Health insurance coverage",
      "Dental and vision",
      "Mental health resources",
      "Fitness reimbursement",
      "Wellness programs"
    ]
  },
  {
    id: 6,
    title: "Professional Development Policy",
    category: "HR Policies",
    lastUpdated: "2026-01-20",
    description: "Learning opportunities, conference attendance, certification support, and career growth programs.",
    sections: [
      "Learning budget allocation",
      "Conference attendance",
      "Certification support",
      "Mentorship programs",
      "Internal training"
    ]
  }
];

export const recognitions = [
  {
    id: 1,
    from: "Michael Chen",
    to: "Emily Rodriguez",
    badge: "Team Player",
    message: "Emily went above and beyond helping our team with the UI redesign. Her collaboration made all the difference!",
    date: "2026-03-01",
    likes: 24
  },
  {
    id: 2,
    from: "Sarah Johnson",
    to: "David Thompson",
    badge: "Innovator",
    message: "David's creative solution to our deployment challenges saved us weeks of work. Brilliant thinking!",
    date: "2026-02-28",
    likes: 18
  },
  {
    id: 3,
    from: "Priya Sharma",
    to: "Lisa Anderson",
    badge: "Leader",
    message: "Lisa has been mentoring junior QA engineers with such patience and expertise. True leadership!",
    date: "2026-02-27",
    likes: 31
  },
  {
    id: 4,
    from: "James Wilson",
    to: "Robert Kim",
    badge: "Innovator",
    message: "Robert's data insights helped us optimize our marketing strategy. Game-changing analytics!",
    date: "2026-02-26",
    likes: 22
  },
  {
    id: 5,
    from: "David Thompson",
    to: "Michael Chen",
    badge: "Team Player",
    message: "Michael stayed late to help debug a critical production issue. Thanks for being an awesome teammate!",
    date: "2026-02-25",
    likes: 27
  }
];

export const upcomingEvents = [
  {
    id: 1,
    title: "Q1 All-Hands Meeting",
    date: "2026-03-15",
    type: "Meeting",
    time: "10:00 AM"
  },
  {
    id: 2,
    title: "Virtual Escape Room Team Building",
    date: "2026-03-22",
    type: "Team Building",
    time: "3:00 PM"
  },
  {
    id: 3,
    title: "Tech Talk: AI in Product Development",
    date: "2026-03-28",
    type: "Learning",
    time: "2:00 PM"
  },
  {
    id: 4,
    title: "Monthly Birthday Celebration",
    date: "2026-03-30",
    type: "Celebration",
    time: "4:00 PM"
  }
];

export const leaveBalance = {
  annual: {
    total: 20,
    used: 5,
    remaining: 15
  },
  sick: {
    total: 10,
    used: 2,
    remaining: 8
  },
  personal: {
    total: 5,
    used: 1,
    remaining: 4
  }
};

export const leaveHistory = [
  {
    id: 1,
    type: "Annual Leave",
    startDate: "2026-02-10",
    endDate: "2026-02-14",
    days: 5,
    status: "Approved",
    reason: "Family vacation"
  },
  {
    id: 2,
    type: "Sick Leave",
    startDate: "2026-01-22",
    endDate: "2026-01-23",
    days: 2,
    status: "Approved",
    reason: "Medical appointment"
  },
  {
    id: 3,
    type: "Personal Leave",
    startDate: "2026-01-08",
    endDate: "2026-01-08",
    days: 1,
    status: "Approved",
    reason: "Personal matter"
  }
];

// Helper function to get today's birthdays
export const getTodaysBirthdays = () => {
  const today = new Date().toISOString().split('T')[0];
  return employees.filter(emp => emp.birthday === today);
};

// Helper function to get work anniversaries
export const getWorkAnniversaries = () => {
  const today = new Date();
  const todayMD = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  
  return employees.filter(emp => {
    const joinMD = emp.joinDate.substring(5);
    if (joinMD === todayMD) {
      const years = today.getFullYear() - parseInt(emp.joinDate.substring(0, 4));
      return years > 0;
    }
    return false;
  }).map(emp => ({
    ...emp,
    years: today.getFullYear() - parseInt(emp.joinDate.substring(0, 4))
  }));
};

// Helper function to get upcoming celebrations (next 30 days)
export const getUpcomingCelebrations = () => {
  const today = new Date();
  const celebrations = [];

  employees.forEach(emp => {
    // Birthday check
    const birthday = new Date(emp.birthday);
    const thisBirthday = new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate());
    if (thisBirthday < today) {
      thisBirthday.setFullYear(today.getFullYear() + 1);
    }
    const daysToBirthday = Math.ceil((thisBirthday - today) / (1000 * 60 * 60 * 24));
    if (daysToBirthday > 0 && daysToBirthday <= 30) {
      celebrations.push({
        type: 'birthday',
        employee: emp,
        date: thisBirthday.toISOString().split('T')[0],
        daysUntil: daysToBirthday
      });
    }

    // Anniversary check
    const joinDate = new Date(emp.joinDate);
    const thisAnniversary = new Date(today.getFullYear(), joinDate.getMonth(), joinDate.getDate());
    if (thisAnniversary < today) {
      thisAnniversary.setFullYear(today.getFullYear() + 1);
    }
    const daysToAnniversary = Math.ceil((thisAnniversary - today) / (1000 * 60 * 60 * 24));
    if (daysToAnniversary > 0 && daysToAnniversary <= 30) {
      const years = today.getFullYear() - joinDate.getFullYear();
      if (years > 0) {
        celebrations.push({
          type: 'anniversary',
          employee: emp,
          date: thisAnniversary.toISOString().split('T')[0],
          daysUntil: daysToAnniversary,
          years: years
        });
      }
    }
  });

  return celebrations.sort((a, b) => a.daysUntil - b.daysUntil);
};
