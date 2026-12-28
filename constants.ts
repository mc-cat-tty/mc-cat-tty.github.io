import { Project, Note } from './types';
import { BLOG_PATHS } from './routes';

// Images import
import avatarImg from "./imgs/avatar.jpg"
import placerankImg from "./imgs/placerank.png"
import doorbellImg from "./imgs/doorbell.png"
import personalFinanceImg from "./imgs/personal-finance.png"
import evolvedAntennaImg from "./imgs/evolved-antenna.png"
import tricoreImg from "./imgs/tricore.png"
import ibmModelFImg from "./imgs/ibm-model-f.png"
import mmrStockImg from "./imgs/mmr-stock.png"
import paavImg from "./imgs/paav.png"
import hpcImg from "./imgs/hpc.png"
import kcompilerImg from "./imgs/kcompiler.png"
import llvmBackendImg from "./imgs/llvm-backend.png"
import asManagerImg from "./imgs/as-manager.png"
import kriaOsImg from "./imgs/kria-os.png"
import kriaFpgaImg from "./imgs/kria-fpga.png"
import doorbellPcbImg from "./imgs/doorbell-pcb.png"
import canSatImg from "./imgs/cansat.png"
import diffTextGen from "./imgs/diffusion-texture-gen.jpeg"
import proteinDesignHackathon from "./imgs/protein-design-hackathon.jpeg"
import dronesPlatooningSim from "./imgs/drones-platooning-sim.jpeg"


export const PERSONAL_INFO = {
  name: "Francesco Mecatti",
  role: "Graduate Computer Science Student",
  bio: `
  I am a Master's student in Computer Science at the [University of Modena and Reggio Emilia](https://www.unimore.it/en) and I am really into robotic and autonomous systems.\
  Over the past few years, I have mostly worked on the platform side of these systems; I am now also studying the learning-based algorithms towards which robotics is increasingly shifting.\
  Outside of CS-related topics, I enjoy learning about and experimenting with electronics and digital modeling & fabrication.
  I am currently a visiting student researcher at the [Italian Institute of Technology](https://www.iit.it/en-US/), where I am working on my Master's thesis on human pose estimation with event cameras.\
  In 2026, I spent 6 months as a Software Engineering intern at the supercar manufacturer [Ferrari S.p.A.](https://www.ferrari.com/)\
  During 2025, I dipped my toe into the world of cybersecurity by competing in [CyberChallenge.IT](https://cyberchallenge.it/en) with the HackingMoRe team.\
  Previously, during the three years of Bachelor's degree, I was involved in my university's Formula Student team, [MMR E-Driverless](https://www.moremodenaracing.it).
  You can view my full educational background and work experience on [LinkedIn](https://www.linkedin.com/in/francesco-mecatti-cs), and an up-to-date list of publications\
  on [Google Scholar](https://scholar.google.com/citations?user=wMwEUTcAAAAJ).
  `,
  avatar: avatarImg,
  socials: {
    github: "https://www.github.com/mc-cat-tty",
    linkedin: "https://www.linkedin.com/in/francesco-mecatti-cs",
    x: "https://x.com/FrancescoMecat2",
    scholar: "https://scholar.google.com/citations?user=wMwEUTcAAAAJ",
  }
};


export const PROJECTS: Project[] = [
  {
    title: 'Drones Platooning Simulator',
    date: 'Oct 2026',
    description: 'Project for the "Distributed Algorithms" lab. Showcases ZeroC ICE, a distributed object framework, in a multi-robot setting.',
    imageUrl: dronesPlatooningSim,
    tags: ['ZeroC ICE', 'Slice IDL', 'Pygame'],
    link: 'https://github.com/mc-cat-tty/drones-platooning'
  },
  {
    title: 'Protein Design Hackathon',
    date: 'May 2026',
    description: '24H to find a computationally designed protein to inhibit the function of Fibroblast Growth Factor Receptor 2.',
    imageUrl: proteinDesignHackathon,
    imageFit: 'contain',
    tags: ['BoltzGen', 'AlphaFold', 'PyMOL'],
    link: 'https://bsse.ethz.ch/news-and-events/d-bsse-news/2026/06/24-hours-of-protein-design.html'
  },
  {
    title: 'Diffusion Texture Generator',
    date: 'Jan 2026',
    description: 'Experiments on Stable Diffusion Inpainting v1.5, used as a neural texture generator, guided by a reference texture and an input anchor patch.',
    imageUrl: diffTextGen,
    tags: ['PyTorch', 'HF Diffusers', 'IP Adapter', 'Classifier Free Guidance'],
    link: 'https://github.com/mc-cat-tty/diffusion-texture-generator',
    readMore: 'https://github.com/mc-cat-tty/diffusion-texture-generator/blob/main/report.pdf'
  },
  {
    title: 'AD Vehicles Assignments',
    date: 'Nov 2024',
    description: 'Assignments for the "Autonomous Driving Vehicles" course. Experimenting with LiDAR clustering, pose estimation, vehicle modeling, trajectory planning and modern controls.',
    imageUrl: paavImg,
    tags: ['Python3', 'C++', 'PCL', 'Eigen3', 'Numpy', 'Matplotlib'],
    link: 'https://github.com/mc-cat-tty/paav-assignments',
    readMore: BLOG_PATHS.adAssignments
  },
  {
    title: 'HPC Assignments',
    date: 'Nov 2024',
    description: 'Assignments for the "High Performance Computing" course. Experimenting with OpenMP, CUDA, and Xilinx Vitis.',
    imageUrl: hpcImg,
    tags: ['C++', 'CUDA', 'OpenMP', 'Vitis', 'Make'],
    link: 'https://github.com/mc-cat-tty/hpc-assignments',
  },
  {
    title: 'AS Manager',
    date: 'Jul 2024',
    description: 'Autonomous System Manager for a Formula Student racing car. Implements a node orchestrator and safety supervisor as defined in the FSG rulebook.',
    imageUrl: asManagerImg,
    tags: ['C++ 23', 'ROS2', 'RCLCPP', 'CMake'],
    link: 'https://github.com/mc-cat-tty/as_manager',
  },
  {
    title: 'Kria OS',
    date: 'May 2024',
    description: 'Real-time Linux recipes and layers for the Xilinx Kria KR260. Based on Yocto/BitBake stack.',
    imageUrl: kriaOsImg,
    tags: ['Xilinx Ultrascale+', 'Linux Kernel', 'PREEMPT_RT', 'SCHED_EDF', 'Devicetree', 'Yocto', 'BitBake', 'Bash'],
    link: 'https://github.com/EdoardoTorrini/mmr-kria-os',
    imageFit: 'contain',
  },
  {
    title: 'Kria Hardware Description',
    date: 'Jun 2024',
    description: 'Vivado hardware description for Kria KR260\'s FPGA. Contains simple signal routing from SoM to carrier board pins.',
    imageUrl: kriaFpgaImg,
    tags: ['Xilinx Ultrascale+', 'Vivado', 'TCL', 'RTL Synth'],
    link: 'https://github.com/mc-cat-tty/mmr-kria-hardware-design',
    imageFit: 'contain',
  },
  {
    title: 'LLVM Backend Assignments',
    date: 'Mar 2024',
    description: 'Custom LLVM 17 transformation passes. Assignments for the "Formal Languages and Compilers" course, back-end module.',
    imageUrl: llvmBackendImg,
    tags: ['C++', 'Clang', 'LLVM 17', 'LLVM IR', 'CMake'],
    link: 'https://github.com/ent0n29/compilers-assignments',
    imageFit: 'contain',
    readMore: BLOG_PATHS.llvmBackendAssignments
  },
  {
    title: 'Kaleidoscope Compiler',
    date: 'Jul 2024',
    description: 'Kaleidoscope to LLVM IR front-end compiler. Final project for the "Formal Languages and Compilers" course, front-end module.',
    imageUrl: kcompilerImg,
    tags: ['C++', 'Clang', 'LLVM 16', 'LLVM IR', 'Flex', 'Bison', 'M4', 'Make'],
    link: 'https://github.com/mc-cat-tty/kcompiler',
  },
  {
    title: 'TriCore Dev. Env.',
    date: 'Mar 2024',
    description: 'Containerized environment for HighTec Tricore GCC + ERIKA Enterprise. Running on Linux and MacOS. Developed during my Bachelor\'s internship to facilitate firmware build for AURIX Tricore boards.',
    imageUrl: tricoreImg,
    tags: ['Docker', 'Tricore GCC', 'Infineon AURIX', 'ERIKA Enterprise'],
    link: 'https://github.com/mc-cat-tty/tricore-dev-env',
    imageFit: 'contain',
  },
  {
    title: 'MMR Stock Manager',
    date: 'May 2024',
    description: 'Electronic components stock manager for MMR Driverless Formula Student team. Final project of Web Technologies course. Embeds a small recommendation system.',
    imageUrl: mmrStockImg,
    tags: ['Python3', 'Django', 'Javascript', 'jQuery', 'Bootstrap 5', 'WebSocket', 'DB modeling', 'REST', 'ORM'],
    link: 'https://github.com/mc-cat-tty/mmr_stock',
    imageFit: 'contain',
    readMore: 'https://github.com/mc-cat-tty/mmr_stock/blob/main/docs/report.pdf'
  },
  {
    title: 'PlaceRank',
    date: 'Jan 2024',
    description: 'Full-text sentiment-aware search engine on Airbnb listings. First experience with IR and NLP models.',
    imageUrl: placerankImg,
    tags: ['Python3', 'NLP', 'BERT', 'GPT', 'Terminal UI'],
    link: 'https://github.com/mc-cat-tty/PlaceRank',
    readMore: 'https://github.com/mc-cat-tty/PlaceRank/blob/main/assets/Slideshow.pdf'
  },
  {
    title: 'PersonalFinance',
    date: 'Jan 2023',
    description: 'A GUI personal finance tracking tool. Written in Java for the OOP exam. Demonstrates OOP principles and heavily exploits Java streams.',
    imageUrl: personalFinanceImg,
    tags: ['Java SE 11', 'Swing', 'Doxygen'],
    link: 'https://github.com/mc-cat-tty/PersonalFinance',
    imageFit: 'contain',
  },
  {
    title: 'CanSat',
    date: 'Mar 2021',
    description: 'Mini satellite deployed at an altitude of 1km using a rocket. Designed from scratch including mechanical parts, electronic circuitry, onboard firmware, ground antenna and ground station software.',
    imageUrl: canSatImg,
    tags: ['C', 'FreeRTOS', 'Python3', 'InfluxDB', 'LoRa protocol', 'KiCAD', 'Fusion360'],
    link: 'https://github.com/ITIS-Enrico-Fermi/Cansat2021',
    imageFit: 'contain',
    readMore: 'https://github.com/ITIS-Enrico-Fermi/Cansat2021/blob/main/report.pdf'
  },
  {
    title: 'PlanarEvolvedAntenna',
    date: 'May 2023',
    description: 'Radiation pattern optimizer for planar antennas via a genetic algorithm. Some experiments have been carried out to test the effectiveness of different variations of the GA.',
    imageUrl: evolvedAntennaImg,
    tags: ['Python3', 'NEC2', 'Numpy', 'Matplotlib'],
    link: 'https://github.com/ITIS-Enrico-Fermi/PlanarEvolvedAntenna',
  },
  {
    title: 'DoorbellCamDaemon',
    date: 'May 2022',
    description: 'People recognition server for a contactless doorbell system. Particular attention was paid to coding style and design patterns.',
    imageUrl: doorbellImg,
    tags: ['C++', 'YOLOv5', 'RTSP', 'MQTT', 'Docker'],
    link: 'https://github.com/mc-cat-tty/DoorbellCamDaemon',
  },
  {
    title: 'IBM Model F Retrofit',
    date: 'Aug 2020',
    description: 'Retrofitting an old IBM Model F XT keyboard with an ESP32. Weekend project during high school.',
    imageUrl: ibmModelFImg,
    tags: ['ESP32', 'Arduino Framework'],
    link: 'https://github.com/mc-cat-tty/IBM-Model-F-XT-Keyboard-ESP32',
  },
  {
    title: 'DoorbellCamPhy',
    date: 'Jun 2022',
    description: '3D models and a PCB for the DoorbellCam project.',
    imageUrl: doorbellPcbImg,
    tags: ['Fusion 360', 'KiCad'],
    link: 'https://github.com/mc-cat-tty/DoorbellCamPhy',
    imageFit: 'contain',
  },
];

export const NOTES: Note[] = [
  {
    courseTitle: 'Distributed Algorithms [IT]',
    description: 'Approximation and distributed algos by professors M. Montangero and G. Cabri. Approximation algos: simple solutions for Traveling Salesman Problem and Vertex Cover, Christofides algo, ILP alternative, BnB optimization. Distributed algorithms: broadcasting, spanning tree, leader election, synchronous networks, routing (with faults management), distributed hash tables, Chord case-study.',
    date: 'Fall 2025',
    downloadUrl: 'https://api.github.com/repos/mc-cat-tty/AlgoritmiDistribuiti',
  },
  {
    courseTitle: 'Deep Learning [EN]',
    description: 'ML refresher, DL architectures (CNN, RNN, TCN, GNN, transformer, AE, QAE), genai, uncertainty estimation, self-supervised/transfer/continual learning, and hints about diffusion models and reinforcement learning. By professors A. Porrello and S. Calderara.',
    date: 'Fall 2025',
    downloadUrl: 'https://api.github.com/repos/mc-cat-tty/DeepLearning',
  },
];