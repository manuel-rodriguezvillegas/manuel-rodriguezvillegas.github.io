import type { PortfolioData, TimelineEvent } from "./types.js";

// English portfolio content. All project and career entries are maintained here.

export const siteContent = {
    "journey": {
        "subtitle": "What my academic and professional paths look like so far.",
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
            "title": "AI Engineering Intern",
            "company": "Audi AG",
            "location": "Ingolstadt, Germany",
            "date": "Jul – Nov 2026",
            "description": "Most of my time at Audi goes into an internal AI coworker for requirements engineers: an agent running on Azure that understands a huge graph database connecting many engineering platforms, with more than 500,000 entries. It answers questions over all of it fast, reliably and with very few tokens, and it also classifies requirements and detects conflicts and duplicates between them, using API integrations, bi-encoder models and fine-tuning. I also work on 3D defect classification: deep learning models that read the geometry of car parts and classify them by defects and manufacturability. The hard part is learning from limited data with strong confounding, so that the models pick up real defects and not shortcuts in the data.",
            "link": "https://www.audi.com/en.html",
            "logo": "assets/icons/experience/audi.png",
            "metrics": [
                { "value": "500k+", "label": "graph entries" }
            ]
        },
        {
            "id": "azzulei",
            "title": "Computer Vision Intern",
            "company": "Azzulei Technologies",
            "location": "Madrid, Spain",
            "date": "Jun – Aug 2025",
            "description": "Built a real time tracking system with YOLO that follows the players and the ball and moves the camera on its own during live football broadcasts, so nobody has to operate it by hand. I also prototyped a generator of match commentary with open source LLMs and speech synthesis models.",
            "link": "https://azzulei.com/en/",
            "logo": "assets/icons/experience/azzulei.png"
        },
        {
            "id": "imperial-urop",
            "title": "Research Assistant",
            "company": "Imperial College London",
            "location": "Remote (London, UK)",
            "date": "Jun – Aug 2024",
            "description": "Worked with an international team of PhD researchers during the UROP programme. Built PyTorch models with Neural ODEs and physics informed neural networks to model dynamical systems such as Lotka–Volterra, SIR and Lorenz under different initial conditions.",
            "link": "https://www.imperial.ac.uk/urop/",
            "logo": "assets/icons/experience/imperial-square.png"
        },
        {
            "id": "endesa",
            "title": "Energy Data Analyst Intern",
            "company": "Endesa",
            "location": "Madrid, Spain",
            "date": "Jun – Aug 2023",
            "description": "Built regression and MLP models that estimate the daily cost of Iberian ancillary services with more than 90% accuracy, used to forecast the energy market at one of the largest utilities in Spain.",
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
            "description": "Class representative and member of the Academic Council. Coursework in generative models, probabilistic AI, MLOps, deep reinforcement learning, geometric deep learning and explainability. Won the 10th Smart Industry Hackathon.",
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
            "description": "Wrote for the Cornell Healthcare Review about AI in healthcare. Studied data science, engineering ethics and strategic technology management.",
            "link": "https://www.engineering.cornell.edu/ece/",
            "logo": "assets/icons/education/cornell.png"
        },
        {
            "id": "bsc-math-ai",
            "degree": "Bachelor’s Degree in Mathematical Engineering and Artificial Intelligence",
            "institution": "Comillas Pontifical University, ETSI ICAI",
            "location": "Madrid, Spain",
            "date": "2021 – 2025",
            "description": "GPA: 8.75/10. Winner of UNIJES Social Tech Challenge for participating in the development of an autonomous wheelchair controlled with voice commands. Strong foundation in mathematics and artificial intelligence.",
            "honors": "Honors in Probability & Statistics, Dynamic Systems, Big Data Architectures, Differential Geometry, Cybersecurity, Advanced Mathematics, and Computer Vision II.",
            "link": "https://www.comillas.edu/en/degrees/bachelors-degree-in-engineering-mathematics-and-artificial-intelligence/",
            "logo": "assets/icons/education/comillas.png"
        }
    ],
    "projects": [
        {
            "title": "Vision-Only Autonomous Drones with Differentiable Simulation",
            "tech": "JAX · Crazyflow · Gaussian Splatting · SHAC · Flax · CNN + GRU",
            "description": "My Master’s thesis asks whether a drone can learn to fly from its camera alone by backpropagating through the simulator itself. A model of our lab’s FPV quadrotor has to cross a 4 m wide corridor and avoid four randomly placed columns using only a 128×72 RGB image and its previous action: no IMU, no position. The corridor is built from gaussian splats, so every frame is differentiable with respect to the drone’s pose, while Crazyflow simulates the physics in JAX across hundreds of parallel worlds. Training uses SHAC: the reward’s gradient flows back through the physics and through the rendered pixels into a CNN + GRU policy, and a critic trained on privileged state covers the rest of the horizon. The central question is how much the gradient through the pixels helps, and how to keep it stable. In simulation, the policy already flies through unseen corridors at up to 5.5 m/s. Experiments on the real drone start in December 2026, and we are targeting the IROS 2027 conference.",
            "image": "assets/projects/drone_corridor.jpg",
            "imageWebp": "assets/projects/drone_corridor.webp",
            "imageWebpSrcset": "assets/projects/drone_corridor.webp 960w",
            "imageWidth": 960,
            "imageHeight": 540,
            "imageAlt": "The drone’s camera view of a gaussian splat corridor, with columns ahead of the goal wall and an inset showing the 128×72 network input.",
            "videos": [
                {
                    "src": "assets/projects/drone_flight.mp4",
                    "poster": "assets/projects/drone_corridor.webp",
                    "width": 960,
                    "height": 540,
                    "label": "The drone’s camera view across several flights, dodging four columns on the way to the goal wall while the colours and textures of the corridor change every episode. An inset shows the 128×72 network input."
                },
                {
                    "src": "assets/projects/drone_map.mp4",
                    "poster": "assets/projects/drone_map.webp",
                    "width": 1600,
                    "height": 396,
                    "label": "Map of the same flights seen from above, drawing the path of the drone between the four columns, with its time and speed."
                }
            ],
            "category": "Master’s thesis · Differentiable simulation",
            "summary": "Training an FPV drone to avoid obstacles from camera pixels alone, backpropagating through differentiable physics and a gaussian splat renderer.",
            "imageId": "vision-only-drones",
            "metrics": [
                { "value": "Dec 2026", "label": "real drone experiments" },
                { "value": "IROS 2027", "label": "target conference" }
            ]
        },
        {
            "title": "S2PRO2: Online Visual Topological Mapping with Spectral Segmentation and Probability of Proximity",
            "tech": "Python · PyTorch · Computer Vision · Spectral Graphs · Odometry Calibration · ROS 2",
            "description": "S2PRO2 builds a map of places while the robot moves, using a single camera and the wheel odometry. The map is a graph: each node is a place, and the edges connect the places the robot has walked between. At every step the system has to answer two questions. Has the camera just entered a new place, and has the robot been here before? For the first one, a frozen DINOv3 model describes every frame, and a new node begins where the spectral connectivity of the recent frames drops. For the second one, the system computes the probability that an earlier node lies within 2 m of the robot. That probability comes from a model of the odometry, calibrated against reference trajectories, that removes the constant drift in the heading of each robot and keeps track of the error that remains. The images only change it when both nodes were seen from a similar direction. Nothing is trained for the task. On 62 test traversals that were never used during design, the system is right nine times out of ten when it closes a loop, and its small descriptor does as well as the AnyLoc backbones, which are about fifty times larger. The most interesting lesson is that the odometry model matters more than the descriptor: four of every five revisits happen in the opposite direction, where a forward camera simply cannot recognise the place. The paper is being prepared for submission to Robotics and Autonomous Systems.",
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
            "category": "Research paper · Visual mapping",
            "summary": "A robot builds a map of places from its camera and wheel odometry, and recognises when it returns to a place it has already seen.",
            "imageId": "s2pro2",
            "metrics": [
                { "value": "0.90", "label": "precision closing loops on 62 unseen traversals" },
                { "value": "50×", "label": "smaller descriptor than AnyLoc, just as accurate" }
            ]
        },
        {
            "title": "Geometric GNNs for Molecular Property Prediction",
            "tech": "PyTorch Geometric · GIN · EGNN · QM9",
            "description": "I compared five graph neural network architectures on four QM9 properties, giving every model the same parameter budget and three random seeds. EGNN, which also sees the 3D coordinates of the atoms, reduced the average normalised test error by 49% over a baseline that only sees which atoms are bonded. Training it with noise kept its accuracy on clean data and made it much more robust when the coordinates are perturbed. An analysis of curvature that controls for the size of the molecule found only weak evidence of oversquashing.",
            "link": "https://github.com/manuel-rodriguezvillegas/molecular_prediction",
            "image": "assets/projects/molecular_gnn.png",
            "imageWebp": "assets/projects/molecular_gnn.webp",
            "imageWebpSrcset": "assets/projects/molecular_gnn_720.webp 720w, assets/projects/molecular_gnn.webp 1600w",
            "imageWidth": 2847,
            "imageHeight": 1805,
            "imageAlt": "Molecular graph illustrating messages exchanged between atoms and functional groups.",
            "category": "Geometric deep learning",
            "summary": "Comparing five GNN architectures on QM9, where the equivariant models nearly halve the prediction error of a baseline that only uses the bonds.",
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
            "tech": "Mistral 7B · QLoRA · PEFT · NF4 · Hugging Face",
            "description": "Fine-tuned Mistral 7B for instruction following on a single 12 GB GPU, with QLoRA and NF4 quantization, training only 0.29% of its parameters. Most of the work was research: choosing the model, the datasets, the PEFT technique and the way to align it.",
            "image": "assets/projects/llm_finetuning.jpg",
            "imageWebp": "assets/projects/llm_finetuning.webp",
            "imageWebpSrcset": "assets/projects/llm_finetuning_720.webp 720w, assets/projects/llm_finetuning.webp 1920w",
            "imageWidth": 1920,
            "imageHeight": 1080,
            "imageAlt": "NVIDIA Jetson computing board and module on a dark background.",
            "category": "Language models",
            "summary": "Fine-tuning Mistral 7B on a single 12 GB GPU while training only 0.29% of its parameters.",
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
            "description": "A real time tracking system that follows the players and the ball and controls a football camera on its own. It combines YOLOv8 detection with optical flow and runs with ONNX. It also includes a prototype that comments on the match with open source LLMs and speech synthesis models. I developed it at Azzulei Technologies.",
            "link": "https://github.com/manuel-rodriguezvillegas/ai_camera",
            "image": "assets/projects/azzulei.png",
            "imageWebp": "assets/projects/azzulei.webp",
            "imageWebpSrcset": "assets/projects/azzulei_720.webp 720w, assets/projects/azzulei.webp 1200w",
            "imageWidth": 1200,
            "imageHeight": 665,
            "imageAlt": "Frame of a football broadcast with the players detected and tracked by the automated camera.",
            "category": "Computer vision",
            "summary": "Tracking the players in real time so that the camera of a live football broadcast moves on its own.",
            "imageId": "multi-object-tracking"
        },
        {
            "title": "Deep RL Car Agent",
            "tech": "PPO · PyTorch · Gymnasium · Stable-Baselines3",
            "description": "Trained an agent to drive around 2D tracks using only RGB images. I built a Gymnasium simulator with continuous steering and throttle, trained a PPO policy across several tracks, and used saliency maps to see which parts of the road guided its decisions.",
            "link": "https://github.com/NatLey30/CarGameRL",
            "image": "assets/projects/car_game_rl.png",
            "imageWebp": "assets/projects/car_game_rl.webp",
            "imageWebpSrcset": "assets/projects/car_game_rl_720.webp 720w, assets/projects/car_game_rl.webp 1178w",
            "imageWidth": 1178,
            "imageHeight": 1148,
            "imageAlt": "Saliency map showing which pixels influence the driving policy on a curved track.",
            "category": "Reinforcement learning",
            "summary": "A driving agent trained with PPO to navigate 2D tracks using only RGB images.",
            "imageId": "deep-rl-car-agent"
        }
    ],
    "skills": {
        "AI & Machine Learning": [
            "Deep Learning",
            "Computer Vision",
            "Natural Language Processing",
            "Agentic AI",
            "Probabilistic AI",
            "Robotics",
            "Deep Reinforcement Learning",
            "Physics Informed NNs"
        ],
        "Tools & Frameworks": [
            "Python",
            "PyTorch",
            "JAX",
            "ROS 2",
            "Git",
            "Docker",
            "Azure",
            "n8n"
        ],
        "Mathematics": [
            "Linear Algebra",
            "Calculus & Analysis",
            "Optimization",
            "Dynamical Systems",
            "Differential Equations",
            "Differential Geometry",
            "Probability & Statistics"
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
            "year": "2021, 2023, 2024",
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
