const PROJECTS_DATA = [
  {
    id: 'alii-hardware-module',
    code: 'HW-01 · DISCRETE ANALOG & DIGITAL',
    title: 'Advanced Light Intensity Indicator (ALII)',
    category: 'pcb',
    featured: true,
    featuredOrder: 1,
    summary: 'Microcontroller-free light intensity indicator built around an LDR, Sallen-Key low-pass filter, LM339N flash ADC, priority encoder, counter, timer, flip-flops, adders, and seven-segment displays on a custom 4-layer PCB.',
    tags: ['4-Layer PCB', 'Analog / Discrete Logic', 'LM339N', '74LS / CD4000'],
    image: '/media/projects/alii.jpg',
    link: 'https://github.com/Venura-Shiromal',
    linkLabel: 'View on GitHub'
  },
  {
    id: 'encoderless-micromouse',
    code: 'ROB-01 · AUTONOMOUS MAZE',
    title: 'Encoderless 9×9 Micromouse Robot',
    category: 'robotics',
    featured: true,
    featuredOrder: 2,
    summary: 'Autonomous maze-solving robot using Arduino Uno, dual 3.7V Li-ion cells, HW-095 driver, LM2596 buck converter, three ultrasonic sensors, IR goal floor detection, and wall-centering state logic without wheel encoders.',
    tags: ['Arduino Uno', 'Ultrasonic & IR', 'State Machine', 'SolidWorks'],
    image: '/media/projects/micromouse.jpg',
    link: 'https://github.com/Venura-Shiromal',
    linkLabel: 'View on GitHub'
  },
  {
    id: 'esp32-s3-gesture-glove',
    code: 'ROB-02 · SPATIAL & EMBEDDED',
    title: 'ESP32-S3 3D Navigation & VR Glove',
    category: 'robotics',
    featured: true,
    featuredOrder: 3,
    summary: 'Wireless controller glove combining an ESP32-S3 N8R2, back-of-hand MPU-6500 IMU, TP4056 power stage, capacitive skin-touch clutch, and Python/OpenCV AprilTag tracking for 3D viewport navigation.',
    tags: ['ESP32-S3', 'MPU-6500 IMU', 'OpenCV / AprilTag', 'Embedded C++'],
    image: '/media/projects/AI-Air-Mouse.png',
    link: 'https://github.com/Venura-Shiromal',
    linkLabel: 'View on GitHub'
  },
  {
    id: 'xplora-exoplanet-ml',
    code: 'ML-01 · ASTROPHYSICS & DATA',
    title: 'Xplora Exoplanet Transit Analyzer',
    category: 'vision-xr',
    featured: false,
    summary: 'Data and machine learning application built with CatBoost models trained on TESS and Kepler light-curve records alongside Lightkurve and SciPy for transit analysis and detection.',
    tags: ['Python', 'CatBoost', 'Lightkurve', 'SciPy'],
    image: '/media/projects/NASA_2025.jpg',
    link: 'https://github.com/Venura-Shiromal',
    linkLabel: 'View on GitHub'
  }
];