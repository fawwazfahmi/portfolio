import { AppWindow, Layout, Smartphone, Plug } from "lucide-react";

export const projects = [
  {
    title: "Youmi Mandarin Scheduling Mobile Application",
    description:
      "Cross-platform scheduling app built with Flutter and Firebase for a Mandarin teaching company. Features include automated scheduling with admin approval, in-app chat, multi-user profiles for parents, and public job postings for teachers.",
    services: ["Mobile Apps", "Custom Integrations"],
    stack: ["Flutter", "Firebase", "Node JS"],
    featured: true,
    points: [
      "Designed and developed a cross-platform mobile application for a Mandarin language teaching company using Flutter and Firebase.",
      "Automated class scheduling by allowing students to request classes, with admin approval/rejection and schedules displayed in a calendar view.",
      "Implemented in-app chat for teachers and students to discuss homework, assignments, and scheduling.",
      "Added advanced multi-user profiles, enabling parents to manage class schedules for children.",
      "Developed a new feature allowing admins to post public class schedules, which teachers can accept, similar to Grab's job acceptance model.",
      "Reduced administrative workload significantly, enabling the client to focus on sales and business growth.",
      "Released the app successfully on both iOS and Android platforms, improving operational efficiency and user satisfaction.",
    ],
    figmaUrl:
      "https://embed.figma.com/design/6JkVaAgVtK8oJsql7oO6n0/Freelance?&node-id=2891-6&embed-host=share&footer=false&theme=system&scaling=scale-down&content-scaling=fixed",
    coverImage: "/images/cover/youmi.svg",
    images: "/images/youmi.svg",
  },
  {
    title: "Learning Management System for Elementary Students",
    description:
      "Developed an LMS for children under 7 using Flutter and Firebase. Included engaging activities for learning alphabets and animals, intuitive UI, and iterative client feedback for improved user experience.",
    services: ["Mobile Apps"],
    stack: ["Flutter", "Firebase", "Node JS"],
    featured: false,
    points: [
      "Employed the Flutter framework in conjunction with Firebase to design and implement an efficacious part-time employee matching system tailored to the restaurant industry. The system efficiently linked available part-time workers with suitable shifts.",
      "Crafted an intuitive user interface, optimizing the scheduling and management of shifts within the restaurant environment.",
      "Undertook end-to-end project ownership as an independent freelancer, from conceptualization to final execution, resulting in the seamless delivery of the functional platform.",
    ],
    figmaUrl:
      "https://embed.figma.com/design/6JkVaAgVtK8oJsql7oO6n0/Freelance?&node-id=2-134&embed-host=share&footer=false&theme=system&scaling=scale-down&content-scaling=fixed",
    coverImage: "/images/cover/basic_lms.svg",
    images: "/images/basic_lms.svg",
  },
  {
    title: "University Student Summons App with NFC",
    description:
      "Built a Flutter + Firebase app integrated with NFC technology to expedite summons processing for university students. Enabled payment record tracking and collaborated with security staff for tailored workflows.",
    services: ["Mobile Apps", "Custom Integrations"],
    stack: ["Flutter", "Firebase", "Node Js", "NFC"],
    featured: true,
    points: [
      "Leveraged the capabilities of Flutter and Firebase to engineer an innovative application aimed at expediting the summons processing for university students, integrated with NFC technology.",
      "Orchestrated the development of an intuitive and user-friendly interface that enabled students and staff to conveniently settle summonses and access comprehensive payment records.",
      "Collaborated directly with university security personnel to align the application's functionality with their operational requirements, ensuring a tailored solution that harmonized seamlessly with their existing systems.",
    ],
    figmaUrl:
      "https://embed.figma.com/design/6JkVaAgVtK8oJsql7oO6n0/Freelance?&node-id=3372-9&embed-host=share&footer=false&theme=system&scaling=scale-down&content-scaling=fixed",
    coverImage: "/images/cover/summon.svg",
    images: "/images/summon.svg",
  },
  {
    title: "Part-Time Employee Matching System for Restaurant",
    description:
      "Flutter + Firebase app that matched part-time workers with restaurant shifts. Designed a simple UI to schedule and manage shifts effectively, reducing operational friction.",
    services: ["Mobile Apps"],
    stack: ["Flutter", "Firebase", "Node Js"],
    featured: false,
    points: [
      "Developed a proficient learning management system utilizing the Flutter framework and Firebase backend to cater to young learners, specifically children below the age of 7. The system centered on engaging activities to facilitate learning of the alphabet and animal names.",
      "Spearheaded the creation of an aesthetically pleasing user interface, consistently introducing inventive design concepts and incorporating iterative feedback loops from the client to refine the user experience.",
      "Maintained a highly collaborative partnership with the client throughout the project lifecycle, beginning with concept visualization and extending through the various phases of development, culminating in a successful deployment.",
    ],
    figmaUrl:
      "https://embed.figma.com/design/6JkVaAgVtK8oJsql7oO6n0/Freelance?&node-id=2-136&embed-host=share&footer=false&theme=system&scaling=scale-down&content-scaling=fixed",
    coverImage: "/images/cover/parttime.svg",
    images: "/images/parttime.svg",
  },
  {
    title: "Elder Companion Booking System",
    description:
      "Collaborated with client to create a booking app for elder companions. Allowed scheduling for routine activities and medical appointments, with strong focus on data privacy and security.",
    services: ["Mobile Apps"],
    stack: ["Flutter", "Firebase"],
    featured: false,
    points: [
      "Engaged in a collaborative partnership with the client to conceptualize and develop an Elder Companion Booking App.",
      "Architected a user-centric platform, facilitating the seamless scheduling of companions dedicated to assisting elderly individuals within their homes or for essential appointments.",
      "Orchestrated the implementation of advanced features, empowering users to adeptly coordinate a spectrum of routine activities and imperative medical engagements.",
      "Demonstrated unwavering commitment to user data privacy and overall security by instituting stringent measures to safeguard sensitive information throughout the platform's ecosystem.",
    ],
    figmaUrl:
      "https://embed.figma.com/design/6JkVaAgVtK8oJsql7oO6n0/Freelance?&node-id=2-135&embed-host=share&footer=false&theme=system&scaling=scale-down&content-scaling=fixed",
    coverImage: "/images/cover/adinita.svg",
    images: "/images/adinita.svg",
  },
  {
    title: "Inventory Management System",
    description:
      "Worked with a team to build an inventory management system. Started with PHP/HTML/CSS/JS, later migrated to Laravel for scalability. Added QR and barcode tracking to streamline operations.",
    services: ["Web Apps"],
    stack: ["Laravel", "PHP", "MySQL", "PHPMyAdmin", "Javascript", "HTML"],
    featured: false,
    points: [
      "Collaborated with a team of two developers to create an Inventory Management System from the ground up for Kantsu Co. Ltd, a Japanese company.",
      "Initiated the project using PHP, HTML, CSS, and JavaScript, ensuring a solid foundation for further development.",
      "Transitioned the project to the Laravel framework to enhance accessibility and reliability before deployment.",
      "Conducted frequent meetings with stakeholders to gather requirements, discuss progress, and ensure alignment with business needs.",
      "Implemented QR code and barcode functionalities to streamline inventory tracking and management.",
    ],
    figmaUrl: null,
    coverImage: null,
    images: null,
  },
  {
    title: "Rakuten Billing System",
    description:
      "Designed and implemented a billing system using Laravel, with QR and barcode features for streamlined billing. Coordinated closely with stakeholders for performance optimization.",
    services: ["Web Apps"],
    stack: ["Laravel", "PHP", "MySQL", "PHPMyAdmin", "Javascript", "HTML"],
    featured: false,
    points: [
      "Collaborated closely with stakeholder to design and develop a Rakuten Billing System using the Laravel framework.",
      "Integrated QR code and barcode capabilities to facilitate efficient billing processes.",
      "Ensured seamless communication between the billing system and external systems, enhancing overall workflow.",
      "Worked in tandem with the team to address user feedback, fine-tune system performance, and ensure optimal user experience.",
    ],
    figmaUrl: null,
    coverImage: null,
    images: null,
  },
  {
    title: "Delivery Note Printing System",
    description:
      "Created a delivery note printing system using Laravel. Added QR and barcode support to improve tracking accuracy and reduce manual effort. Conducted testing and debugging to ensure reliability.",
    services: ["Web Apps"],
    stack: ["Laravel", "PHP", "MySQL", "PHPMyAdmin", "Javascript", "HTML"],
    featured: false,
    points: [
      "Played a vital role in the development of a user-friendly Delivery Note Printing System using Laravel.",
      "Collaborated with the team to incorporate QR code and barcode functionalities, simplifying delivery tracking.",
      "Streamlined the printing process, reducing manual effort and improving accuracy.",
      "Collaborated with stakeholders to refine system requirements and ensure alignment with operational needs.",
      "Conducted thorough testing and debugging to deliver a reliable and efficient solution for enhanced delivery management.",
    ],
    figmaUrl: null,
    coverImage: null,
    images: null,
  },
  {
    title: "Landing Pages for UAG Petrogas",
    description:
      "Developed responsive landing pages using Angular and hosted on Firebase, focusing on modern design and performance optimization.",
    services: ["Landing Pages"],
    stack: ["Angular", "Firebase", "HTML", "Javascript"],
    featured: false,

    points: [],
    figmaUrl: null,
    coverImage: null,
    images: null,
  },
];
