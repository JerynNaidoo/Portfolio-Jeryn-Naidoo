export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize collaboration, fostering open communication, and teamwork ",
    description: "",
    className: "lg:col-span-3 md:col-span-4 md:row-span-2 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-1 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly strive for improvement",
    className: "lg:col-span-1 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-3 md:col-span-3 md:row-span-2",
    imgClassName: "w-full h-full",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Currently completing a Udemy course on AI and Machine Learning",
    description: "The Inside Scoop",
    className: "md:col-span-4 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-4 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "C++ Quiz-Based Video Game",
    des: "Survive hoards of zombies in order to rescue your fallen comrade in this thrilling, action-packed video game",
    img: "/Dead_Horizon.png",
    iconLists: ["/c++.png", "/raylibtech_main.png"],
    link: "https://github.com/JerynNaidoo/Dead-Horizon.git",
    directory: "View Github",
  },
  {
    id: 2,
    title: "Python Automated Essay Grading Model",
    des: "This natural langauge processing project makes use of machine learning librariess to build a prototype essay score classfier",
    img: "/Essay_Grading.png",
    iconLists: ["/NLTK.png", "/Pandas.png", "/NumPy.png", "/Matplotlib.png", "/Seaborn.svg", "/Sklearn.png"],
    link: "https://colab.research.google.com/drive/1wkVnDrxm_B5nDAzSK8B2sT37y4xxtk8c?usp=sharing",
    directory: "View Colab Notebook",
  },
  {
    id: 3,
    title: "3D Unity Shooter Game",
    des: "A hoard survival shooter game set in the wild west. Made with Unity 6 and C#",
    img: "/Quickdraw.png",
    iconLists: ["/Unity.png", "/C#.png"],
    link: "https://github.com/JerynNaidoo/Quickdraw.git",
    directory: "View Github",
  },
  {
    id: 4,
    title: "Modern Personal Portfolio Website",
    des: "A modern portfolio website made using NextJS with Typescript and modern component libraries",
    img: "/Portfolio.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/Aceternity.png", "/React.png"],
    link: "https://github.com/JerynNaidoo/Portfolio-Jeryn-Naidoo.git",
    directory: "View Github",
  },
  {
    id: 5,
    title: "Multi-Agent Reinforcement Learning For Autonomous Air Traffic Control",
    des: "A Multi-Agent Reinforcement Learning (MARL) environment for air traffic management, conflict detection, and resolution. This project extends the BlueSky-Gym wrapper to support multi-aircraft control and coordination using deep reinforcement learning policies.",
    img: "/MARL.png",
    iconLists: [],
    link: "https://github.com/JerynNaidoo/MARL-SimulatorEnvironment.git",
    directory: "View Github",
  },
  {
    id: 6,
    title: "Cardiovascular Disease Risk Predict",
    des: "Led data preprocessing and decision tree modeling for a four-member cardiovascular disease screening project. Cleaned and prepared tens of thousands of patient records through physiological consistency checks, outlier filtering, categorical encoding, and leakage-free scaling, then tuned the model using stratified cross-validation. Evaluated decision tree, support vector machine, and ensemble models on unseen patient data alongside explainability and statistical testing, achieving solid predictive performance and high ensemble precision.",
    img: "/Cardio.png",
    iconLists: [],
    link: "https://colab.research.google.com/drive/11ih2g0jaiZdx_6tPBz37LCiC4B-tvPUL?usp=sharing",
    directory: "View Colab Notebook",
  },
  {
    id: 7,
    title: "Single-Qubit Quantum Data Re-uploading Classifier",
    des: "Implemented and analytically verified a single-qubit data re-uploading classifier across one to three layers with a small set of parameters in PennyLane, matching exact unitary matrix derivations to state-vector simulations within machine precision. Benchmarked non-linear circular classification against parameter-matched classical baselines, demonstrating substantially higher test accuracy. Also evaluated mean squared error versus fidelity loss functions alongside noisy quantum hardware constraints, including finite-shot scaling, depolarising decay, and coherent gate errors.",
    img: "/Quantum-2.png",
    iconLists: [],
    link: "https://colab.research.google.com/drive/1xHM0uXn89aRWFnkOUVH3M5Jen3SfD8Ld?usp=sharing",
    directory: "View Colab Notebook",
  },
];

// export const testimonials = [
//   {
//     quote:
//       "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
//     name: "Michael Johnson",
//     title: "Director of AlphaStream Technologies",
//   },
//   {
//     quote:
//       "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
//     name: "Michael Johnson",
//     title: "Director of AlphaStream Technologies",
//   },
//   {
//     quote:
//       "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
//     name: "Michael Johnson",
//     title: "Director of AlphaStream Technologies",
//   },
//   {
//     quote:
//       "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
//     name: "Michael Johnson",
//     title: "Director of AlphaStream Technologies",
//   },
//   {
//     quote:
//       "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
//     name: "Michael Johnson",
//     title: "Director of AlphaStream Technologies",
//   },
// ];

// export const companies = [
//   {
//     id: 1,
//     name: "cloudinary",
//     img: "/cloud.svg",
//     nameImg: "/cloudName.svg",
//   },
//   {
//     id: 2,
//     name: "appwrite",
//     img: "/app.svg",
//     nameImg: "/appName.svg",
//   },
//   {
//     id: 3,
//     name: "HOSTINGER",
//     img: "/host.svg",
//     nameImg: "/hostName.svg",
//   },
//   {
//     id: 4,
//     name: "stream",
//     img: "/s.svg",
//     nameImg: "/streamName.svg",
//   },
//   {
//     id: 5,
//     name: "docker.",
//     img: "/dock.svg",
//     nameImg: "/dockerName.svg",
//   },
// ];

export const workExperience = [
  {
    id: 1,
    title: "AI and Machine Learning",
    desc: "Currently working on enhancing my ability to implement and utilize machine learning and AI algorithms in real world projects",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Web Development",
    desc: "Aspiring to enhance my web development skills by building one project at a time, starting with simple front end development and eventually becoming proficient in full stack development",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Embedded Software Systems",
    desc: "I one day wish to develop my C++ abilities to be able to work on embedded software for performance-critical systems, and eventually learning C for RTOS-powered systems",
    className: "md:col-span-2", // change to md:col-span-2
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Game Development",
    desc: "With basic experience with the Unity game engine I one day wish to be able to develop simple video games. I also aspire to be able to utilize gameification for aspects out side of game development",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/JerynNaidoo",
  },
  {
    id: 2,
    img: "/link.svg",
    link: "https://linkedin.com/in/jeryn-naidoo",
  },
];