const PROJECTS_DATA = [
  {
    id: 'alii-hardware-module',
    code: 'HW-01 · DISCRETE ANALOG & DIGITAL',
    title: 'Advanced Light Intensity Indicator (ALII)',
    category: 'pcb',
    featured: true,
    featuredOrder: 2,
    summary: 'Microcontroller-free light intensity indicator built around an LDR, Sallen-Key low-pass filter, LM339N flash ADC, priority encoder, counter, timer, flip-flops, adders, and seven-segment displays on a custom 4-layer PCB.',
    tags: ['4-Layer PCB', 'Analog / Discrete Logic', 'Sallen-Key Filter', 'Flash ADC'],
    image: '/assets/projects/alii.jpg',
    link: 'https://github.com/Venura-Shiromal/Advanced-Light-Intensity-Indicator',
    linkLabel: 'View on GitHub'
  },
  {
    id: 'diy-vr-headset',
    code: 'XR-01 · OPENVR & APRILTAG',
    title: 'DIY VR Headset (SteamVR supported)',
    category: 'vision-xr',
    featured: true,
    featuredOrder: 1,
    summary: 'Custom OpenVR head-tracking setup pairing a webcam and AprilTag HMD tracker with a C++ SteamVR driver (driver_apriltag_tracker.dll) and One-Euro filtered Python UDP bridging for seated controller play.',
    tags: ['VR', 'HCI', 'CV', 'OpenVR'],
    image: '/assets/projects/vr-headset.jpg',
    link: 'https://github.com/Venura-Shiromal/DIY-VR-Headset',
    linkLabel: 'View on GitHub'
  },
  {
    id: 'emf-reader',
    code: 'HW-02 · MAGNETIC FIELDS',
    title: 'EMF Reader',
    category: 'pcb',
    featured: true,
    featuredOrder: 3,
    summary: 'Microcontroller-free, K2-style magnetic flux density (B-field) meter built from scratch to detect and indicate ambient alternating magnetic fields using pure analog/hardware stages.',
    tags: ['No Microcontroller', 'Hardware', 'B-Field Sensing', 'Electromagnetism'],
    image: '/assets/projects/emf.jpg',
    link: 'https://github.com/Venura-Shiromal/EMF-Reader',
    linkLabel: 'View on GitHub'
  },
  {
    id: 'gpu-repair',
    code: 'HW-02 · COMPUTER HARDWARE',
    title: 'Repairing a dead GPU',
    category: 'pcb',
    featured: false,
    summary: 'Repairing a dead GPU by identifying and replacing faulty components.',
    tags: ['Nvidia','GPU','Repair','Hardware'],
    image: '/assets/projects/gpu-repair.jpg',
    link: 'https://github.com/Venura-Shiromal/Repairing-a-GPU',
    linkLabel: 'View on GitHub'
  },
  {
    id: 'encoderless-micromouse',
    code: 'ROB-01 · AUTONOMOUS MAZE',
    title: 'Encoderless Micromouse Robot',
    category: 'robotics',
    featured: false,
    summary: 'Autonomous maze-solving robot using Arduino Uno, dual 3.7V Li-ion cells, HW-095 driver, LM2596 buck converter, three ultrasonic sensors, IR goal floor detection, and wall-centering state logic without wheel encoders.',
    tags: ['Arduino Uno', 'Ultrasonic & IR', 'State Machine', 'SolidWorks'],
    image: '/assets/projects/micromouse.jpg',
    link: 'https://github.com/Venura-Shiromal/Micromouse-Competition-EE',
    linkLabel: 'View on GitHub'
  },
  {
    id: 'ai-air-mouse',
    code: 'ML-02 · COMPUTER VISION & AI',
    title: 'AI Air Mouse',
    category: 'vision-xr',
    featured: false,
    summary: 'Computer vision and AI-driven air mouse and gesture-to-mouse control system.',
    tags: ['Python', 'OpenCV', 'Mediapipe', 'Gesture Control'],
    image: '/assets/projects/AI-Air-Mouse.png',
    link: 'https://github.com/Venura-Shiromal/Gesture-to-Mouse',
    linkLabel: 'View on GitHub'
  },
  {
    id: 'xplora-exoplanet-ml',
    code: 'ML-01 · ASTROPHYSICS & DATA',
    title: 'Xplora Exoplanet Detector',
    category: 'vision-xr',
    featured: false,
    summary: 'Data and machine learning application built with CatBoost models trained on TESS and Kepler light-curve records alongside Lightkurve and SciPy for transit analysis and detection.',
    tags: ['Python', 'CatBoost', 'Lightkurve', 'SciPy'],
    image: '/assets/projects/NASA_2025.jpg',
    link: 'https://github.com/Venura-Shiromal/NASA-Space-Apps-2025',
    linkLabel: 'View on GitHub'
  }
];