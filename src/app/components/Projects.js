const projects = [
  {
    title: "Pneumonia Detection from Chest X-Rays",
    description:
      "Machine learning pipeline for detecting pneumonia using transfer learning on chest X-ray images.",
    highlights: [
      "Used pre-trained CNNs to improve accuracy with limited compute",
      "Built and optimized the end-to-end pipeline, including data preprocessing, model training, and evaluatio",
      "Leveraged pre-trained deep learning models to improve accuracy while minimizing compute time",
      "Evaluated performance using ROC curves and accuracy metrics"
    ],
    tech: "PyTorch, TensorFlow, NumPy, Matplotlib",
    pdf: "/ECE176.pdf"
  },
    {
      title: "Triton Fit",
      description:
        "Led a 6-person team to build a full-stack workout platform with customizable training plans, progress tracking, and secure authentication.",
      highlights: [
        "Designed full CRUD architecture for workouts and user data",
        "Integrated Auth0 for secure authentication",
        "Implemented GitHub Actions CI with mandatory PR checks",
        "Followed Agile workflow using GitHub Projects"
      ],
      tech: "React, JavaScript, NoSQL, Auth0, GitHub Actions",
      pdf:"https://youtu.be/4zu0a9kmVwc"
    },
    // {
    //   title: "Sticky Notes App",
    //   description:
    //     "CRUD-based notes app with favorites, labels, and theme toggling.",
    //   tech: "React, Context API, Hooks",
    //   github: "https://github.com/yourusername/sticky-notes",
    //   demo: "",
    // },
    {
      title: "IoT Wardrobe Assistant",
      description:
        "End-to-end IoT and AI system that provides real-time clothing recommendations using sensor data and machine learning.",
      highlights: [
        "Built FastAPI backend with custom cookie-based authentication",
        "Integrated ESP32 sensors via MQTT for live environmental data",
        "Stored and visualized real-time data in SQL database",
        "Embedded LLM-powered assistant for intelligent recommendations",
        "Designed secure deployment architecture with protected APIs"
      ],
      tech: "FastAPI, MQTT, ESP32, SQL, LLM APIs, Docker",
      pdf:"https://www.youtube.com/watch?v=POV5HBWKXUA"
    },
    {
      title: "Microprocessor and Assembler for FEC",
      description:
        "Designed a microprocessor with a 9 bit instruction set architecture capable of calculating closest and furthest hamming pairs and arithmetic pairs.",
      highlights: [
        "Capable of calculating closest and furthest Hamming pairs and arithmetic pairs decoding, transmitting, and receiving in Verilog",
        "Microprocessor consisted of a control unit, 4 registers in the dat-mem block, 8 registers in the reg file, instruction rom, PC, and branch block",
        " Used Quartus to create an RTL diagram of the microprocessor. Load and Store design"
      ],
      tech: "PyTorch, TensorFlow, NumPy, Matplotlib",
      pdf: "/FEC.pdf",
    }
    
  ];
  
  export default function Projects() {
    return (
      <section id="projects" className="py-24">
        <h2 className="text-3xl font-bold mb-12">Projects</h2>
  
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <div
              key={i}
              className="border rounded-2xl p-6 hover:shadow-lg transition"
            >
              <div className="border border-white/10 rounded-2xl p-6 bg-white/5 backdrop-blur">
  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

  <p className="text-gray-400">{project.description}</p>

  <ul className="mt-4 space-y-2 text-sm text-gray-400">
    {project.highlights?.map((point, idx) => (
      <li key={idx} className="flex items-start gap-2">
        <span className="text-cyan-400 mt-1">▸</span>
        <span>{point}</span>
      </li>
    ))}
  </ul>

  <p className="mt-4 text-sm">
    <span className="text-cyan-400">Tech:</span> {project.tech}
    
    
  </p>
  <p className="mt-4 text-sm">
    <span className="text-cyan-400"></span> {project.pdf && (
  <a
    href={project.pdf}
    target="_blank"
    rel="noopener noreferrer"
    className="text-sm text-cyan-400 hover:underline"
  >
    View Project 
  </a>
)}
    
  </p>
  
  
</div>
  
          

             
            </div>
          ))}
        </div>
      </section>
    );
  }
  