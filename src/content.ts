import type { PortfolioData, TimelineEvent } from "./types.js";

// English portfolio content. All project and career entries are maintained here.

export const siteContent = {
    "journey": {
        "subtitle": "My studies and my work so far.",
        "academic": "Academic",
        "professional": "Professional",
        "exchange": "Exchange / Abroad",
        "present": "Present"
    },
    "links": {
        "viewWebsite": "Visit website →",
        "viewProgram": "View programme →",
        "viewProject": "View code →",
        "viewAward": "Learn more →"
    },
    "projects": {
        "about": "Inside the project",
        "private": "Private repository",
        "technologies": "Technologies"
    }
};

export const portfolioData: PortfolioData = {
    "experience": [
        {
            "id": "audi",
            "title": "AI Research Intern",
            "company": "Audi AG",
            "location": "Ingolstadt, Germany",
            "date": "Jul – Nov 2026",
            "description": [
                "At Audi I worked on defect detection for 3D car parts. I trained deep learning models that take the geometry of a part and classify it by its defects and by how easy it is to manufacture. There was little labelled data and it was strongly confounded, so a large part of the work was making sure the models learn the real defects and not shortcuts in the data.",
                "I also built an internal AI assistant for requirements engineers. It searches a database of more than 500,000 entries, classifies requirements and finds duplicates and conflicts between them, using embedding similarity, bi-encoder models and fine-tuning."
            ],
            "link": "https://www.audi.com/en.html",
            "logo": "assets/icons/experience/audi.png"
        },
        {
            "id": "azzulei",
            "title": "Computer Vision Intern",
            "company": "Azzulei Technologies",
            "location": "Madrid, Spain",
            "date": "Jun – Aug 2025",
            "description": ["Built a real time tracking system with YOLO that follows the players and the ball and moves the camera on its own during live football broadcasts, so nobody has to operate it by hand. I also prototyped a generator of match commentary with open source LLMs and speech synthesis models."],
            "link": "https://azzulei.com/en/",
            "logo": "assets/icons/experience/azzulei.png"
        },
        {
            "id": "imperial-urop",
            "title": "Research Assistant",
            "company": "Imperial College London",
            "location": "Remote (London, UK)",
            "date": "Jun – Aug 2024",
            "description": ["Worked with an international team of PhD researchers during the UROP programme. Built PyTorch models with Neural ODEs and physics informed neural networks to model dynamical systems such as Lotka–Volterra, SIR and Lorenz under different initial conditions."],
            "link": "https://www.imperial.ac.uk/urop/",
            "logo": "assets/icons/experience/imperial-square.png"
        },
        {
            "id": "endesa",
            "title": "Energy Data Analyst Intern",
            "company": "Endesa",
            "location": "Madrid, Spain",
            "date": "Jun – Aug 2023",
            "description": ["Built regression and MLP models that estimate the daily cost of Iberian ancillary services with more than 90% accuracy, used to forecast the energy market at one of the largest utilities in Spain."],
            "link": "https://www.endesa.com/en",
            "logo": "assets/icons/experience/endesa-square.png"
        }
    ],
    "education": [
        {
            "id": "msc-ai",
            "degree": "Master's Degree in Artificial Intelligence",
            "institution": "Comillas Pontifical University, ETSI ICAI",
            "location": "Madrid, Spain",
            "date": "Sep 2025 – Dec 2026",
            "description": ["Class representative and member of the Academic Council. Coursework in generative models, probabilistic AI, MLOps, deep reinforcement learning, geometric deep learning and explainability. Won the 10th Smart Industry Hackathon."],
            "honors": "Honors in Information Geometry.",
            "link": "https://www.comillas.edu/en/master-en-inteligencia-artificial-avanzada/",
            "logo": "assets/icons/education/comillas.png"
        },
        {
            "id": "cornell-exchange",
            "degree": "Exchange Student, Electrical & Computer Engineering",
            "institution": "Cornell University",
            "location": "Ithaca, NY, USA",
            "date": "Jan – May 2025",
            "description": ["Wrote for the Cornell Healthcare Review about AI in healthcare. Studied data science, engineering ethics and strategic technology management."],
            "link": "https://www.engineering.cornell.edu/ece/",
            "logo": "assets/icons/education/cornell.png"
        },
        {
            "id": "bsc-math-ai",
            "degree": "Bachelor’s Degree in Mathematical Engineering and Artificial Intelligence",
            "institution": "Comillas Pontifical University, ETSI ICAI",
            "location": "Madrid, Spain",
            "date": "2021 – 2025",
            "description": ["GPA: 8.75/10. Winner of UNIJES Social Tech Challenge for participating in the development of an autonomous wheelchair controlled with voice commands. Strong foundation in mathematics and artificial intelligence."],
            "honors": "Honors in Probability & Statistics, Dynamic Systems, Big Data Architectures, Differential Geometry, Cybersecurity, Advanced Mathematics, and Computer Vision II.",
            "link": "https://www.comillas.edu/en/degrees/bachelors-degree-in-engineering-mathematics-and-artificial-intelligence/",
            "logo": "assets/icons/education/comillas.png"
        }
    ],
    "projects": [
        {
            "title": "Vision-Only Drones with Differentiable Simulation",
            "tech": "JAX · Crazyflow · Gaussian Splatting · SHAC · Flax · CNN + GRU",
            "description": [
                "For my Master’s thesis I train a neural network to fly our lab’s FPV quadrotor using only its camera. At every step the network receives a 128×72 RGB image and its own previous action. It has no IMU, depth, or position estimation.",
                "The drone learns in a simulated forest with trees, rocks and uneven ground, all made of gaussian splats for smoother gradients. Every flight has a different layout, and its colours, weather, haze and shadows change as well, improving generalization. The physics runs in Crazyflow, a quadrotor simulator written in JAX, in 128 parallel worlds.",
                "Because the simulator is differentiable, I can train with SHAC instead of estimating the gradient from samples, as standard reinforcement learning does. The gradient of the reward goes back through the physics over a short horizon, and a privileged critic covers what comes after it. This gradient is much less noisy than one estimated from samples. The renderer is differentiable too, and part of the thesis is finding out when the gradient through the pixels helps and how to keep it stable. The policy is a CNN followed by a GRU.",
                "A policy trains in under 5 hours. The best one so far reaches the goal in 95% of the test flights in a normal forest and in 84% in a forest with twice as many trees, and I’m still improving several parts of the system. Experiments on the real drone come next."
            ],
            "image": "assets/projects/drone_forest_fpv.jpg",
            "imageWebp": "assets/projects/drone_forest_fpv.webp",
            "imageWebpSrcset": "assets/projects/drone_forest_fpv.webp 960w",
            "imageWidth": 960,
            "imageHeight": 540,
            "imageAlt": "The drone’s camera view of a simulated forest, with an inset showing the 128×72 image that the network receives.",
            "videos": [
                {
                    "src": "assets/projects/drone_forest_fpv.mp4",
                    "poster": "assets/projects/drone_forest_fpv.webp",
                    "width": 960,
                    "height": 540,
                    "label": "The drone’s camera view during two flights through the simulated forest, one after the other. An inset shows the 128×72 image that the network receives."
                },
                {
                    "src": "assets/projects/drone_forest_map.mp4",
                    "poster": "assets/projects/drone_forest_map.webp",
                    "width": 800,
                    "height": 320,
                    "label": "The same two flights seen from above, drawing the path of the drone between the trees and the rocks, with its time and speed."
                }
            ],
            "category": "Master’s thesis · Computer Vision · Reinforcement Learning",
            "summary": "Training FPV drones to avoid obstacles using onyl its onboard RGB camera as input. The policy is trained with differentiable simulation, which uses the analytical gradient instead of noisy estimates (much more sample-efficient).",
            "imageId": "vision-only-drones",
            "metrics": [
                { "value": "95%", "label": "success in a simulated forest" },
                { "value": "84%", "label": "in a forest twice as dense" },
                { "value": "< 5 h", "label": "of training" }
            ]
        },
        {
            "title": "S2PRO2: Online Visual Topological Mapping with Spectral Segmentation and Probability of Proximity",
            "tech": "Python · PyTorch · Computer Vision · Spectral Graphs · Odometry Calibration · ROS 2",
            "description": [
                "S2PRO2 builds a map of places while the robot moves, using a single camera and the wheel odometry. The map is a graph: each node is a place, and the edges connect the places the robot has walked between.",
                "At every step the system has to answer two questions. Has the camera just entered a new place, and has the robot been here before? For the first one, a frozen DINOv3 model describes every frame, and a new node begins where the spectral connectivity of the recent frames drops. For the second one, the system computes the probability that an earlier node lies within 2 m of the robot. That probability comes from a model of the odometry, calibrated against reference trajectories, that removes the constant drift in the heading of each robot and keeps track of the error that remains. The images only change it when both nodes were seen from a similar direction.",
                "Nothing is trained for the task. On 62 test traversals that were never used during design, the system is right nine times out of ten when it closes a loop, and its small descriptor does as well as the AnyLoc backbones, which are about fifty times larger. The most interesting lesson is that the odometry model matters more than the descriptor: four of every five revisits happen in the opposite direction, where a forward camera simply cannot recognise the place.",
                "The paper has been submitted to Robotics and Autonomous Systems, and the preprint will be on arXiv soon."
            ],
            "link": "https://github.com/manuel-rodriguezvillegas/s2pro2",
            "image": "assets/projects/freiburg_a.png",
            "imageWebp": "assets/projects/freiburg_a.webp",
            "imageWebpSrcset": "assets/projects/freiburg_a.webp 1280w",
            "imageWidth": 1280,
            "imageHeight": 720,
            "imageAlt": "S2PRO2 mapping the COLD Freiburg A laboratory: the robot camera, the spectral connectivity of the recent frames and the map of places with its loop closures.",
            "videos": [
                {
                    "src": "assets/projects/freiburg_a.mp4",
                    "poster": "assets/projects/freiburg_a.webp",
                    "width": 1280,
                    "height": 720,
                    "label": "S2PRO2 mapping a traversal of COLD Freiburg A at 18 times its real speed: the robot camera, the spectral connectivity that decides where each place begins, and the map growing as the loop closures are accepted."
                }
            ],
            "category": "Research paper · Computer Vision · Robotics",
            "summary": "A robot builds a map of places from its camera and wheel odometry, and recognises when it returns to a place it has already seen. Submitted to Robotics and Autonomous Systems, and soon on arXiv.",
            "imageId": "s2pro2",
            "metrics": [
                { "value": "0.90", "label": "precision closing loops on 62 unseen traversals" },
                { "value": "50×", "label": "smaller descriptor than AnyLoc, just as accurate" }
            ]
        },
        {
            "title": "Deep RL Car Agent",
            "tech": "PPO · PyTorch · Gymnasium · Stable-Baselines3",
            "description": [
                "A team project in which we trained an agent to drive around 2D tracks from images alone. We wrote the simulator in Gymnasium, with continuous steering and throttle. The agent only sees 128×128 RGB frames, and since one frame does not show how fast the car is going, it receives the last three.",
                "The policy is trained with PPO from Stable-Baselines3, with our own CNN to read the images and a reward that follows the progress along the track. Collisions are introduced little by little with a curriculum, and we searched the hyperparameters with Optuna. The agent trains on several tracks so that it does not memorise one.",
                "Afterwards we computed saliency maps with SmoothGrad to check which parts of the image the policy looks at when it decides. The picture shows one of them on a curve."
            ],
            "link": "https://github.com/NatLey30/CarGameRL",
            "image": "assets/projects/car_game_rl.png",
            "imageWebp": "assets/projects/car_game_rl.webp",
            "imageWebpSrcset": "assets/projects/car_game_rl_720.webp 720w, assets/projects/car_game_rl.webp 1178w",
            "imageWidth": 1178,
            "imageHeight": 1148,
            "imageAlt": "Saliency map showing which pixels influence the driving policy on a curved track.",
            "category": "Reinforcement Learning · Computer Vision",
            "summary": "An agent that learns to drive around 2D tracks with PPO, seeing only the image of the track.",
            "imageId": "deep-rl-car-agent",
            "metrics": [
                { "value": "Only pixels", "label": "as input, no sensors or telemetry" }
            ]
        },
        {
            "title": "Geometric GNNs for Molecular Property Prediction",
            "tech": "PyTorch Geometric · GIN · EGNN · QM9",
            "description": [
                "I compared five graph neural network architectures on four properties of the QM9 dataset. To keep the comparison fair, every model has the same parameter budget and is trained with three random seeds.",
                "EGNN is equivariant to rotations and translations and uses the 3D coordinates of the atoms. Its average normalised test error was 49% lower than that of a baseline that only sees which atoms are bonded. Training it with noise on the coordinates kept its accuracy on clean data and made it much more robust when the coordinates are perturbed.",
                "I also analysed the curvature of the molecular graphs to look for oversquashing. Once the size of the molecule is controlled for, the evidence for it was weak."
            ],
            "link": "https://github.com/manuel-rodriguezvillegas/molecular_prediction",
            "image": "assets/projects/molecular_gnn.png",
            "imageWebp": "assets/projects/molecular_gnn.webp",
            "imageWebpSrcset": "assets/projects/molecular_gnn_720.webp 720w, assets/projects/molecular_gnn.webp 1600w",
            "imageWidth": 2847,
            "imageHeight": 1805,
            "imageAlt": "Molecular graph illustrating messages exchanged between atoms and functional groups.",
            "category": "Graph Neural Networks · Geometric Deep Learning",
            "summary": "Five graph neural networks compared on QM9. The model that uses the 3D geometry of the molecule makes about half the error of one that only sees the bonds.",
            "imageId": "molecular-gnn",
            "metrics": [
                { "value": "−49%", "label": "test error against a baseline that only uses the bonds" }
            ],
            "imageCredit": {
                "text": "Image: TUM DAML",
                "url": "https://www.cs.cit.tum.de/daml/fragment-biased-gnns/"
            }
        },
        {
            "title": "Fine-Tuning an LLM on a Single GPU",
            "tech": "Mistral 7B · QLoRA · LoRA · AdaLoRA · IA³ · NF4 · Hugging Face",
            "description": [
                "We fine-tuned Mistral 7B to follow instructions on a single 12 GB GPU. The base model is quantized to 4 bits with NF4 and stays frozen, and only small LoRA adapters are trained. That is about 21 million parameters, 0.29% of the model.",
                "Before training we compared LoRA, AdaLoRA and IA³ by the memory and the number of parameters that each one needs, and we chose the base model from the published results of several families.",
                "The training data is about 65,000 instruction examples taken from Alpaca, No Robots and Dolly. The whole fine-tuning, with the model, the adapters and the optimizer, fits in the 12 GB of the card."
            ],
            "image": "assets/projects/llm_finetuning.jpg",
            "imageWebp": "assets/projects/llm_finetuning.webp",
            "imageWebpSrcset": "assets/projects/llm_finetuning_720.webp 720w, assets/projects/llm_finetuning.webp 1920w",
            "imageWidth": 1920,
            "imageHeight": 1080,
            "imageAlt": "NVIDIA Jetson computing board and module on a dark background.",
            "category": "LLMs · Neural Network Optimization",
            "summary": "Mistral 7B fine-tuned on a single 12 GB GPU, training only 0.29% of its parameters.",
            "imageId": "efficient-llm-finetuning",
            "metrics": [
                { "value": "0.29%", "label": "of parameters trained, on one 12 GB GPU" }
            ],
            "imageCredit": {
                "text": "Image: NVIDIA",
                "url": "https://nvidianews.nvidia.com/multimedia/autonomous-machines/jetson"
            }
        },
        {
            "title": "Automated Football Camera",
            "tech": "YOLOv8 · Optical Flow · PyTorch · ONNX",
            "description": [
                "I developed this system during my internship at Azzulei Technologies. It follows the players and the ball in real time and uses them to move a football camera on its own. It combines YOLOv8 detection with ByteTrack and optical flow, which keeps the tracking stable when players occlude each other and with a ball that is small and fast. The models run with ONNX.",
                "The camera has to move smoothly, so the tracked positions are turned into stable camera movements and it does not jump after every detection. The project also includes a prototype that comments on the match with open source LLMs and speech synthesis models."
            ],
            "link": "https://github.com/manuel-rodriguezvillegas/ai_camera",
            "image": "assets/projects/azzulei.png",
            "imageWebp": "assets/projects/azzulei.webp",
            "imageWebpSrcset": "assets/projects/azzulei_720.webp 720w, assets/projects/azzulei.webp 1200w",
            "imageWidth": 1200,
            "imageHeight": 665,
            "imageAlt": "Frame of a football broadcast with the players detected and tracked by the automated camera.",
            "category": "Computer Vision",
            "summary": "Tracking the players in real time so that the camera of a live football broadcast moves on its own.",
            "imageId": "multi-object-tracking",
            "metrics": [
                { "value": "Smooth control", "label": "of the camera from live tracking" }
            ]
        }
    ],
    "skills": {
        "Software": [
            "Python (Advanced)",
            "C++ (Basic)",
            "PyTorch",
            "ROS 2",
            "Git",
            "Docker",
            "K8S",
            "Azure",
            "JAX"
        ],
        "AI & ML": [
            "Computer Vision",
            "Robotics",
            "Deep Reinforcement Learning",
            "LLMs",
            "Differentiable Simulation",
            "Agentic AI"
        ],
        "Mathematics": [
            "Linear Algebra",
            "Probabilistic AI",
            "Optimization",
            "Differential Geometry",
            "Statistics"
        ],
        "Languages": [
            "Spanish (Native)",
            "English (Fluent)",
            "German (Beginner)"
        ]
    },
    "awards": [
        {
            "title": "Bending Spoons Hackathon Winner",
            "year": "2026",
            "location": "Milan, Italy",
            "description": "Selected among Spain's top 20 tech students for First Ascent and winner of the event's hackathon.",
            "icon": "assets/icons/awards/bending-spoons.svg",
            "link": "https://spain.firstascent.io/"
        },
        {
            "title": "Winner of the 10th Smart Industry Hackathon",
            "year": "2025",
            "location": "Madrid, Spain",
            "description": "Built a virtual assistant with recommendations for train operators.",
            "icon": "assets/icons/awards/caf.png",
            "link": "https://github.com/manuel-rodriguezvillegas/hackathon_kearney"
        },
        {
            "title": "Winner of UNIJES Social Tech Challenge",
            "year": "2024",
            "location": "Bilbao, Spain",
            "description": "Took part in the development of an autonomous wheelchair controlled with voice commands.",
            "icon": "assets/icons/awards/trophy.png",
            "link": "https://socialtech-challenge.org"
        },
        {
            "title": "Academic Excellence Scholarship",
            "year": "2021, 2023, 2024, 2025",
            "location": "Madrid, Spain",
            "description": "Awarded to university students with outstanding academic records in the Community of Madrid.",
            "icon": "assets/icons/awards/madrid.png",
            "link": "https://www.comunidad.madrid/servicios/educacion/becas-excelencia-universitarios"
        },
        {
            "title": "Baccalaureate Academic Honours",
            "year": "2021",
            "location": "Madrid, Spain",
            "description": "The second highest GPA in the Community of Madrid.",
            "icon": "assets/icons/awards/madrid.png",
            "link": null
        }
    ]
};

// Each event references an experience or education entry by "ref". Its title,
// institution and logo come from that entry unless overridden here.
export const timelineData: { events: TimelineEvent[] } = {
    "events": [
        {
            "type": "academic",
            "ref": "bsc-math-ai",
            "label": "ICAI · BEng",
            "title": "BE Mathematical Engineering & AI",
            "institution": "Comillas ICAI",
            "start": "2021-09",
            "end": "2024-12"
        },
        {
            "type": "exchange",
            "ref": "cornell-exchange",
            "label": "Cornell",
            "title": "Exchange — ECE",
            "start": "2025-01",
            "end": "2025-05"
        },
        {
            "type": "academic",
            "ref": "msc-ai",
            "label": "ICAI · Master’s",
            "institution": "Comillas ICAI",
            "start": "2025-09",
            "end": "2026-12"
        },
        {
            "type": "professional",
            "ref": "endesa",
            "label": "Endesa",
            "start": "2023-06",
            "end": "2023-08"
        },
        {
            "type": "professional",
            "ref": "imperial-urop",
            "label": "Imperial",
            "title": "Research Assistant (UROP)",
            "start": "2024-06",
            "end": "2024-08"
        },
        {
            "type": "professional",
            "ref": "azzulei",
            "label": "Azzulei",
            "start": "2025-06",
            "end": "2025-08"
        },
        {
            "type": "professional",
            "ref": "audi",
            "label": "Audi AG",
            "start": "2026-07",
            "end": "2026-11"
        }
    ]
};
