/* --------------------------------------------------------------------------
   1. STRUCTURED DATA FOR 3D SPACE CARDS & PROJECTS ARCHIVE
   -------------------------------------------------------------------------- */
const PHOTO_URL = "https://instagram.fgyd20-2.fna.fbcdn.net/v/t51.82787-19/603893770_18070459673573250_3774591113040449270_n.jpg?_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=GAqw-iOCd8XB-DJAAPZOH2GeCmI0bmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=jxY8IwcJXJYQ7kNvwFfw3Cu&_nc_oc=Adq5QeFrqFmj_fbJH2XQWXyvKqd99dNv6lFxUcQHKoxsFNf9Mxh4uhZKOTQTTcaW9NQ&_nc_zt=24&_nc_ht=instagram.fgyd20-2.fna&_nc_gid=fwK7TNX52Uj6e73-dBWJcw&_nc_ss=7bbaf&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQVdtbO-NBp0FVKo2m69GZAXC5qNBbjtlGsrEnKjM-k5oA&oe=6B2208D6";

const DOOR_CARDS = {
  home: [
    {
      id: 'home-card-1',
      category: 'ABOUT ME // 01 — EDUCATION',
      title: 'ADA University Student',
      shortDesc: 'I study Computer Science at ADA University in Baku, building strong foundations in programming, algorithms, and software engineering.',
      fullDesc: 'Currently pursuing a Bachelor of Science in Computer Science at ADA University. My coursework spans digital logic design, structured programming, discrete mathematics, and modern web development.',
      tags: ['ADA University', 'Computer Science', 'Baku', 'CS Major'],
      zPos: -1450,
      xOffset: -26,
      yOffset: -8,
      svgBanner: `<div class="w-full h-32 bg-[#07080c] flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
        <div class="absolute inset-0 opacity-20" style="background-image: radial-gradient(#c8ff00 1px, transparent 1px); background-size: 14px 14px;"></div>
        <span class="font-mono text-[10px] text-acid tracking-[0.25em] uppercase">BAKU • AZERBAIJAN</span>
        <span class="font-display font-extrabold text-xl sm:text-2xl text-chalk mt-1 tracking-wide">ADA UNIVERSITY</span>
        <span class="font-mono text-[11px] text-chalk/70 mt-1">B.Sc. Computer Science</span>
      </div>`
    },
    {
      id: 'home-card-2',
      category: 'ABOUT ME // 02 — FUTURE FOCUS',
      title: 'Looking Toward AI Engineering',
      shortDesc: 'Focused on growing into AI Engineering—exploring machine learning, neural networks, and intelligent software systems.',
      fullDesc: 'Looking toward AI Engineering as my primary direction: combining my Computer Science foundation at ADA University with Python, algorithms, and data-driven architectures to build smart, impactful AI solutions.',
      tags: ['AI Engineering', 'Machine Learning', 'Neural Networks', 'Python'],
      zPos: -2250,
      xOffset: 26,
      yOffset: 8,
      svgBanner: `<svg viewBox="0 0 400 150" class="w-full h-32 bg-[#07080c]" xmlns="http://www.w3.org/2000/svg">
        <line x1="75" y1="35" x2="200" y2="25" stroke="rgba(200,255,0,0.35)" stroke-width="1.5"/>
        <line x1="75" y1="35" x2="200" y2="75" stroke="rgba(244,244,240,0.22)" stroke-width="1.2"/>
        <line x1="75" y1="75" x2="200" y2="25" stroke="rgba(244,244,240,0.22)" stroke-width="1.2"/>
        <line x1="75" y1="75" x2="200" y2="75" stroke="rgba(200,255,0,0.45)" stroke-width="1.8"/>
        <line x1="75" y1="75" x2="200" y2="125" stroke="rgba(244,244,240,0.22)" stroke-width="1.2"/>
        <line x1="75" y1="115" x2="200" y2="75" stroke="rgba(244,244,240,0.22)" stroke-width="1.2"/>
        <line x1="75" y1="115" x2="200" y2="125" stroke="rgba(200,255,0,0.35)" stroke-width="1.5"/>
        <line x1="200" y1="25" x2="325" y2="55" stroke="rgba(200,255,0,0.45)" stroke-width="1.6"/>
        <line x1="200" y1="75" x2="325" y2="55" stroke="rgba(200,255,0,0.55)" stroke-width="2"/>
        <line x1="200" y1="75" x2="325" y2="95" stroke="rgba(244,244,240,0.28)" stroke-width="1.3"/>
        <line x1="200" y1="125" x2="325" y2="95" stroke="rgba(200,255,0,0.45)" stroke-width="1.6"/>
        <circle cx="75" cy="35" r="7" fill="#f4f4f0"/>
        <circle cx="75" cy="75" r="7" fill="#c8ff00"/>
        <circle cx="75" cy="115" r="7" fill="#f4f4f0"/>
        <circle cx="200" cy="25" r="7" fill="#f4f4f0"/>
        <circle cx="200" cy="75" r="9" fill="#c8ff00"/>
        <circle cx="200" cy="125" r="7" fill="#f4f4f0"/>
        <circle cx="325" cy="55" r="8" fill="#c8ff00"/>
        <circle cx="325" cy="95" r="8" fill="#f4f4f0"/>
      </svg>`
    },
    {
      id: 'home-card-3',
      category: 'ABOUT ME // 03 — IDENTITY',
      title: 'Mammadhasanli Ugur',
      shortDesc: 'Computer Science undergraduate at ADA University, guitarist, and creative developer.',
      fullDesc: 'Mammadhasanli Ugur — Computer Science student at ADA University in Baku, passionate about software engineering, interactive web design, and playing guitar.',
      tags: ['Mammadhasanli Ugur', 'ADA University', 'Portfolio'],
      zPos: -3050,
      xOffset: 0,
      yOffset: 0,
      isCenterProfile: true,
      svgBanner: `<div class="w-full py-5 bg-[#07080c] flex flex-col items-center justify-center gap-3">
        <img
          src="${PHOTO_URL}"
          onerror="this.onerror=null;this.src='https://placehold.co/400x400/0d2342/f4f4f0?text=UGUR';"
          alt="Mammadhasanli Ugur"
          class="w-24 h-24 rounded-full object-cover border-2 border-acid shadow-lg"
        />
        <span class="font-editorial font-black text-base sm:text-lg text-chalk tracking-wider uppercase text-center px-2">
          MAMMADHASANLİ UGUR
        </span>
      </div>`
    }
  ],
  projects: [
    {
      id: 'proj-1',
      category: 'PROJECT // 01 — HARDWARE LOGIC',
      title: 'Project 1: How Does Hardware Work?',
      shortDesc: 'We built and tested NOT, AND, and OR logic gates from scratch on a breadboard using NPN transistors, resistors, pushbuttons, and LEDs.',
      fullDesc: 'In this team lab project for SITE 1101, we went down to the hardware level to see how computers actually compute. Using a solderless breadboard, PN2222 NPN transistors, 330Ω and 2kΩ resistors, pushbuttons, and LEDs, we wired and tested NOT, AND, and OR logic gates from scratch, filmed a step-by-step breakdown of how current flows through each circuit, and documented our team engineering work.',
      tags: ['Logic Gates', 'Breadboard', 'Transistors', 'Hardware'],
      zPos: -1450,
      xOffset: -24,
      yOffset: -10,
      svgBanner: `<img src="Project1.jpg" onerror="this.onerror=null;this.src='file:///C:/Users/Ugur/Desktop/PROJECT%204/Project1.jpg';" alt="Project 1" class="w-full h-36 object-cover" />`
    },
    {
      id: 'proj-2',
      category: 'PROJECT // 02 — COMMUNITY OUTREACH',
      title: 'Project 2: Hour of Code / Hour of AI',
      shortDesc: 'We organized and taught a hands-on coding workshop for our local community using Microsoft MakeCode to introduce algorithms and AI concepts.',
      fullDesc: 'For our community outreach project, we planned, registered, and hosted a live Hour of Code (Hour of AI) workshop for local students. Using Microsoft MakeCode, we introduced ADA University, guided participants through interactive algorithmic puzzles and block coding, awarded completion certificates to every student, and produced a recap video capturing the session.',
      tags: ['Hour of Code', 'Microsoft MakeCode', 'Teaching', 'Community'],
      zPos: -2250,
      xOffset: 24,
      yOffset: 10,
      svgBanner: `<img src="Project2.jpg" onerror="this.onerror=null;this.src='file:///C:/Users/Ugur/Desktop/PROJECT%204/Project2.jpg';" alt="Project 2" class="w-full h-36 object-cover" />`
    },
    {
      id: 'proj-3',
      category: 'PROJECT // 03 — AUTONOMOUS ROBOTICS',
      title: 'Project 3: LEGO Mindstorms EV3 Line-Follower',
      shortDesc: 'We built and programmed an autonomous LEGO Mindstorms EV3 robot with a gyro sensor to detect, navigate, and follow complex line tracks.',
      fullDesc: 'Working in the ADA University Robo Lab with a LEGO Mindstorms EV3 kit, we assembled an artist/rover prototype equipped with a gyro sensor and programmed it using MakeCode JavaScript and Blocks. We calibrated motor speeds and rotation angles so the robot could autonomously detect and smoothly follow predefined line tracks across multiple test surfaces.',
      tags: ['LEGO Mindstorms EV3', 'Gyro Sensor', 'JavaScript', 'Robotics'],
      zPos: -3050,
      xOffset: 0,
      yOffset: -4,
      svgBanner: `<img src="Project3.jpg" onerror="this.onerror=null;this.src='file:///C:/Users/Ugur/Desktop/PROJECT%204/Project3.jpg';" alt="Project 3" class="w-full h-36 object-cover" />`
    }
  ],
  about: [
    {
      id: 'about-card-1',
      category: 'DOSSIER // 01 — ACHIEVEMENT',
      title: '3rd Place • Changemakers Hackathon 2025',
      shortDesc: 'Secured 3rd Place at the Changemakers Hackathon 2025, building an innovative solution under intense competition.',
      fullDesc: 'Earned 3rd Place podium finish at Changemakers Hackathon 2025—collaborating on rapid prototyping, problem-solving, and pitching a high-impact tech solution.',
      tags: ['3rd Place', 'Changemakers Hackathon 2025', 'Innovation'],
      zPos: -1450,
      xOffset: -24,
      yOffset: -10,
      svgBanner: `<div class="w-full h-32 bg-[#07080c] flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
        <span class="font-mono text-[10px] text-acid tracking-[0.22em] uppercase">🏆 PODIUM WINNER // 2025</span>
        <span class="font-display font-extrabold text-lg sm:text-xl text-chalk mt-1">3RD PLACE</span>
        <span class="font-mono text-[11px] text-chalk/80 mt-0.5">CHANGEMAKERS HACKATHON 2025</span>
      </div>`
    },
    {
      id: 'about-card-2',
      category: 'DOSSIER // 02 — FLUENCY MATRIX',
      title: 'Languages & Technical Stack',
      shortDesc: 'Fluent in Azerbaijani, English, Russian, C++, Python, Java, HTML/CSS, Photoshop, and Figma.',
      fullDesc: 'Full fluency across human languages (Azerbaijani, English, Russian) and technical tools & programming languages (C++, Python, Java, HTML/CSS, Photoshop, Figma).',
      tags: ['Azerbaijani', 'English', 'Russian', 'C++', 'Python', 'Java', 'HTML/CSS', 'Photoshop', 'Figma'],
      zPos: -2250,
      xOffset: 24,
      yOffset: 10,
      svgBanner: `<div class="w-full bg-[#07080c] grid grid-cols-3 gap-1.5 p-2.5 font-mono text-[9px] font-bold text-center items-center">
        <div class="p-1.5 rounded border border-acid/60 text-acid">AZ • FLUENT</div>
        <div class="p-1.5 rounded border border-acid/60 text-acid">EN • FLUENT</div>
        <div class="p-1.5 rounded border border-acid/60 text-acid">RU • FLUENT</div>
        <div class="p-1.5 rounded border border-white/25 text-chalk">C++ • FLUENT</div>
        <div class="p-1.5 rounded border border-white/25 text-chalk">PYTHON • FLUENT</div>
        <div class="p-1.5 rounded border border-white/25 text-chalk">JAVA • FLUENT</div>
        <div class="p-1.5 rounded border border-acid/60 text-acid">HTML/CSS • FLUENT</div>
        <div class="p-1.5 rounded border border-acid/60 text-acid">PHOTOSHOP • FLUENT</div>
        <div class="p-1.5 rounded border border-acid/60 text-acid">FIGMA • FLUENT</div>
      </div>`
    },
    {
      id: 'about-card-3',
      category: 'DOSSIER // 03 — ACTIVITIES',
      title: 'Activities & Background',
      shortDesc: 'Playing guitar, training in karate for 9+ years, ADA School alumnus, and building confidential projects beyond ADA University.',
      fullDesc: 'My journey includes playing guitar, over 9 years of dedicated karate training, graduating from ADA School before entering ADA University, and actively working on numerous projects outside the university that remain top-secret for now.',
      tags: ['Guitar', 'Karate 9+ Years', 'ADA School', 'Secret Projects'],
      zPos: -3050,
      xOffset: 0,
      yOffset: 0,
      svgBanner: `<div class="w-full bg-[#07080c] flex flex-col justify-center gap-1.5 p-3.5 text-left font-mono text-[11px]">
        <div class="flex items-center gap-2 text-chalk"><span class="text-acid">▸</span><span>Playing Guitar</span></div>
        <div class="flex items-center gap-2 text-chalk"><span class="text-acid">▸</span><span>Karate Practitioner (9+ Years)</span></div>
        <div class="flex items-center gap-2 text-chalk"><span class="text-acid">▸</span><span>Came from ADA School</span></div>
        <div class="flex items-center gap-2 text-acid"><span class="text-acid">▸</span><span>Multiple Secret Projects Outside ADA Univ.</span></div>
      </div>`
    }
  ]
};

const PORTFOLIO_NODES = DOOR_CARDS.projects;
