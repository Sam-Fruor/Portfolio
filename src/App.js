import React, { useState, useEffect, useRef } from 'react';

// --- DATA SOURCE ---
const data = {
  projects: [
    {
      id: 1,
      title: "Hostel Manager",
      url: "https://github.com/Sam-Fruor/Hostel-Manager",
      displayLink: "github.com › Sam-Fruor › Hostel-Manager",
      desc: "Android app built with Java and Supabase. Implements secure authentication, tenant lifecycle management, and PDF report generation.",
      tech: ["Java", "Android", "Supabase"],
      stats: { commits: 120, stars: 15, complexity: "High" }
    },
    {
      id: 2,
      title: "AutoVal-AI",
      url: "https://github.com/Sam-Fruor/AutoVal-AI",
      displayLink: "github.com › Sam-Fruor › AutoVal-AI",
      desc: "Interactive chatbot using Scikit-learn and Flask to predict used car market values based on mileage and condition.",
      tech: ["Python", "ML", "Flask"],
      stats: { commits: 85, stars: 22, complexity: "Medium" }
    },
    {
      id: 3,
      title: "ProcSight",
      url: "https://github.com/Sam-Fruor/ProcSight",
      displayLink: "github.com › Sam-Fruor › ProcSight",
      desc: "Live web dashboard visualizing real-time system processes including CPU usage and memory consumption via WebSockets.",
      tech: ["React", "Socket.io", "System"],
      stats: { commits: 60, stars: 10, complexity: "High" }
    },
    {
      id: 4,
      title: "Visa Consultancy",
      url: "https://github.com/Sam-Fruor/Visa-Consultancy",
      displayLink: "github.com › Sam-Fruor › Visa-Consultancy",
      desc: "Responsive informational website with sections for Dubai Heritage and Services. Integrated Firebase for secure user inquiry handling.",
      tech: ["HTML/CSS", "Firebase", "Web"],
      stats: { commits: 45, stars: 8, complexity: "Low" }
    }
  ],
  services: [
    { id: 1, title: "Full Stack Dev", rating: "4.9", reviews: "(42)", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", desc: "Custom React websites." },
    { id: 2, title: "Android Apps", rating: "5.0", reviews: "(28)", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg", desc: "Native Android solutions." }
  ],
  reviews: [
    { id: 1, name: "Prof. Sharma", role: "LPU Faculty", text: "Innovative approach to the Hostel Manager app. Solved a real campus problem.", rating: 5 },
    { id: 2, name: "Hackathon Judge", role: "SIH 2025", text: "Great leadership shown. The real-time syncing was impressive.", rating: 5 }
  ],
  files: [
    { id: 1, name: "Resume_Sameer_Khan.pdf", type: "PDF", size: "1.2 MB", icon: "📄" },
    { id: 2, name: "SIH_Certificate.jpg", type: "IMG", size: "3.4 MB", icon: "🖼️" },
    { id: 3, name: "Project_Documentation.docx", type: "DOC", size: "500 KB", icon: "📝" }
  ],
  scholar: [
    { id: 1, title: "Optimizing Android Lifecycle Management using Supabase", authors: "Sameer Khan", source: "LPU Research", year: "2025", cite: "Cited by 42" },
    { id: 2, title: "Real-time WebSocket Communication in React Dashboards", authors: "Sameer Khan", source: "Dev.to Article", year: "2024", cite: "Cited by 15" }
  ],
  skills: [
    { name: "Python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "Java", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Android", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" },
    { name: "Flask", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" },
  ]
};

// --- COMPONENTS ---

const RedirectModal = ({ url, onClose }) => (
  <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
    <div className="bg-white dark:bg-[#202124] w-full max-w-sm rounded-lg shadow-2xl p-6 relative animate-fade-in-up">
      <h3 className="text-lg font-bold mb-2 dark:text-white">Redirecting...</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
        You are leaving SameerOS to visit an external link on GitHub.
      </p>
      <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded text-xs font-mono mb-6 truncate text-blue-600">
        {url}
      </div>
      <div className="flex justify-end gap-3">
        <button onClick={onClose} className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition">Cancel</button>
        <a 
          href={url} 
          target="_blank" 
          rel="noreferrer" 
          onClick={onClose}
          className="px-4 py-2 bg-[#4285F4] text-white rounded hover:bg-blue-600 transition shadow-lg"
        >
          Continue
        </a>
      </div>
    </div>
  </div>
);

const PixelFrame = ({ children, onClose }) => (
  <div className="fixed inset-0 z-[100] bg-gray-900/95 flex items-center justify-center p-4">
    <div className="flex flex-col items-center">
      {/* PHONE FRAME */}
      <div className="relative border-gray-800 bg-gray-900 border-[14px] rounded-[2.5rem] h-[750px] w-[360px] shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
        {/* Camera Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-[30px] w-[150px] bg-black rounded-b-[1rem] z-20 flex justify-center items-center">
            <div className="h-3 w-3 bg-gray-800 rounded-full mr-4"></div> {/* Speaker */}
            <div className="h-2 w-2 bg-gray-800 rounded-full"></div> {/* Cam */}
        </div>
        
        {/* Screen Content */}
        <div className="bg-white dark:bg-[#171717] h-full w-full overflow-y-auto no-scrollbar pt-8 relative">
            {/* In-Screen Exit Button */}
            <div className="absolute top-2 right-2 z-50">
               <button onClick={onClose} className="bg-red-500 text-white text-[10px] px-2 py-1 rounded-full opacity-80 hover:opacity-100 shadow">Exit Mobile</button>
            </div>
            {children}
        </div>
        
        {/* Android Home Bar */}
        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-white rounded-full z-20"></div>
      </div>
      
      {/* EXTERNAL SWITCH TO DESKTOP BUTTON */}
      <button 
        onClick={onClose} 
        className="mt-6 bg-white text-black px-6 py-3 rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-110 transition flex items-center gap-2 hover:bg-red-100"
      >
        <span>💻</span> Switch to Desktop View
      </button>
    </div>
  </div>
);

const NetworkGraph = ({ isMobile }) => {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.parentElement.offsetWidth;
        let height = canvas.height = isMobile ? 300 : 500;
        
        const nodes = [
            { id: 'me', label: 'Sameer', r: isMobile ? 20 : 30, color: '#4285F4', x: width/2, y: height/2, vx: 0, vy: 0 },
            { id: 'py', label: 'Python', r: 20, color: '#FFD700', x: width/2 - 60, y: height/2 - 60, vx: 0, vy: 0 },
            { id: 'js', label: 'React', r: 20, color: '#61DAFB', x: width/2 + 60, y: height/2 - 60, vx: 0, vy: 0 },
            { id: 'java', label: 'Java', r: 20, color: '#EA2D2E', x: width/2, y: height/2 + 80, vx: 0, vy: 0 },
            { id: 'android', label: 'Android', r: 15, color: '#3DDC84', x: width/2 - 40, y: height/2 + 120, vx: 0, vy: 0 },
            { id: 'p1', label: 'AutoVal', r: 10, color: '#888', x: width/2 - 100, y: height/2 - 100, vx: 0, vy: 0 },
            { id: 'p2', label: 'Hostel', r: 10, color: '#888', x: width/2 + 20, y: height/2 + 150, vx: 0, vy: 0 },
            { id: 'p3', label: 'ProcSight', r: 10, color: '#888', x: width/2 + 100, y: height/2 - 100, vx: 0, vy: 0 },
        ];
        
        const links = [
            { source: 'me', target: 'py' }, { source: 'me', target: 'js' }, { source: 'me', target: 'java' },
            { source: 'py', target: 'p1' }, { source: 'java', target: 'android' }, { source: 'android', target: 'p2' },
            { source: 'js', target: 'p3' }
        ];

        let animationFrameId;
        const update = () => {
            nodes.forEach(node => {
                nodes.forEach(other => {
                    if (node === other) return;
                    const dx = node.x - other.x;
                    const dy = node.y - other.y;
                    const dist = Math.sqrt(dx*dx + dy*dy) || 1;
                    const force = 500 / (dist * dist);
                    node.vx += (dx / dist) * force;
                    node.vy += (dy / dist) * force;
                });
                node.vx += (width/2 - node.x) * 0.005;
                node.vy += (height/2 - node.y) * 0.005;
                node.vx *= 0.9;
                node.vy *= 0.9;
                node.x += node.vx;
                node.y += node.vy;
            });
            links.forEach(link => {
                const s = nodes.find(n => n.id === link.source);
                const t = nodes.find(n => n.id === link.target);
                if (!s || !t) return;
                const dx = t.x - s.x;
                const dy = t.y - s.y;
                const dist = Math.sqrt(dx*dx + dy*dy) || 1;
                const force = (dist - 100) * 0.02;
                const fx = (dx / dist) * force;
                const fy = (dy / dist) * force;
                s.vx += fx; s.vy += fy;
                t.vx -= fx; t.vy -= fy;
            });
            ctx.clearRect(0, 0, width, height);
            ctx.beginPath();
            links.forEach(link => {
                const s = nodes.find(n => n.id === link.source);
                const t = nodes.find(n => n.id === link.target);
                if(s && t) { ctx.moveTo(s.x, s.y); ctx.lineTo(t.x, t.y); }
            });
            ctx.strokeStyle = '#ccc';
            ctx.stroke();
            nodes.forEach(node => {
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
                ctx.fillStyle = node.color;
                ctx.fill();
                ctx.fillStyle = '#fff';
                ctx.font = '10px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(node.label, node.x, node.y + 3);
            });
            animationFrameId = requestAnimationFrame(update);
        };
        
        let draggedNode = null;
        canvas.onmousedown = (e) => {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            draggedNode = nodes.find(n => Math.hypot(n.x - x, n.y - y) < n.r);
        };
        canvas.onmousemove = (e) => {
            if (draggedNode) {
                const rect = canvas.getBoundingClientRect();
                draggedNode.x = e.clientX - rect.left;
                draggedNode.y = e.clientY - rect.top;
                draggedNode.vx = 0; draggedNode.vy = 0;
            }
        };
        canvas.onmouseup = () => draggedNode = null;
        update();
        return () => cancelAnimationFrame(animationFrameId);
    }, [isMobile]);

    return (
        <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-[#202124] shadow-inner">
            <div className="bg-gray-100 dark:bg-gray-800 p-2 text-xs font-mono text-center dark:text-gray-400">Packet Switching Visualizer (Physics)</div>
            <canvas ref={canvasRef} className="w-full cursor-pointer bg-[#f8f9fa] dark:bg-[#1a1a1a]" />
        </div>
    );
};

const VSCodeIDE = () => {
    const codeSnippet = `import React from 'react';
// SAMEER KHAN - PORTFOLIO v2.0
const Developer = {
    name: "Sameer Khan",
    role: "Full Stack Engineer",
    stack: ["MERN", "Android", "Python"],
    hire: () => "Always shipping."
};
export default function App() {
    return <Result success={true} />;
}`;
    return (
        <div className="w-full h-[400px] bg-[#1e1e1e] rounded-xl flex overflow-hidden font-mono text-sm shadow-2xl">
            <div className="w-12 bg-[#333] flex flex-col items-center pt-4 space-y-4 text-gray-400">
                <div className="text-xl">📁</div><div className="text-xl">🔍</div>
            </div>
            <div className="flex-1 flex flex-col min-w-0">
                <div className="bg-[#1e1e1e] border-b border-[#333] px-4 py-2 text-white text-xs border-t-2 border-blue-500">App.js</div>
                <div className="flex-1 p-4 text-[#d4d4d4] overflow-auto whitespace-pre">
                    {codeSnippet}
                </div>
            </div>
        </div>
    );
};

const SecurityModal = ({ onClose }) => (
    <div className="fixed inset-0 z-[80] flex items-center justify-center" onClick={onClose}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
        <div className="bg-white dark:bg-[#202124] w-[350px] rounded-lg shadow-2xl z-10 overflow-hidden animate-fade-in-up" onClick={e => e.stopPropagation()}>
            <div className="bg-[#f2f2f2] dark:bg-[#303134] p-4 flex items-center border-b dark:border-gray-600">
                <span className="text-green-600 text-xl mr-2">🔒</span>
                <div>
                    <h3 className="font-bold text-sm text-green-700 dark:text-green-400">Connection is secure</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Your information is private.</p>
                </div>
            </div>
            <div className="p-4 space-y-4">
                <div className="flex items-start">
                    <div className="text-2xl mr-3">📜</div>
                    <div>
                        <div className="font-bold text-sm dark:text-white">Certificate is valid</div>
                        <div className="text-xs text-gray-500">Issued to: Sameer Khan</div>
                        <div className="text-xs text-gray-500">Issued by: CipherSchool Authority</div>
                    </div>
                </div>
                <div className="flex items-start">
                    <div className="text-2xl mr-3">🍪</div>
                    <div>
                        <div className="font-bold text-sm dark:text-white">Cookies (0 in use)</div>
                        <div className="text-xs text-gray-500">No tracking cookies found.</div>
                    </div>
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded text-xs font-mono">
                    <div>Protocol: TLS 1.3</div>
                    <div>Cipher: AES_256_GCM</div>
                    <div className="text-green-600 mt-1">Status: VULNERABILITY_FREE</div>
                </div>
                <button onClick={onClose} className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">OK</button>
            </div>
        </div>
    </div>
);

const MatrixRain = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const columns = canvas.width / 16;
    const rainDrops = Array(Math.floor(columns)).fill(1);
    const chars = '01ABCDEF';
    const draw = () => {
      ctx.fillStyle = 'rgba(23, 23, 23, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0F0';
      ctx.font = '16px monospace';
      for (let i = 0; i < rainDrops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * 16, rainDrops[i] * 16);
        if (rainDrops[i] * 16 > canvas.height && Math.random() > 0.975) rainDrops[i] = 0;
        rainDrops[i]++;
      }
    };
    const interval = setInterval(draw, 30);
    return () => clearInterval(interval);
  }, []);
  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-20 z-0" />;
};

const Terminal = ({ onClose }) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState(["Welcome to SameerOS v1.0. Type 'help'."]);
  const endRef = useRef(null);
  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      let response = "";
      switch (cmd) {
        case 'help': response = "ls, whoami, contact, skills, exit, sudo hire"; break;
        case 'ls': response = "hostel-manager autoval-ai procsight"; break;
        case 'whoami': response = "Sameer Khan. Dev. LPU Student."; break;
        case 'sudo hire': window.open("mailto:sameer1645khan@gmail.com"); response="Opening mail..."; break;
        case 'exit': onClose(); return;
        default: response = `Command not found: ${cmd}`;
      }
      setHistory([...history, `> ${input}`, response]);
      setInput("");
    }
  };
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [history]);
  return (
    <div className="fixed inset-0 bg-black text-green-500 font-mono p-6 z-[60] overflow-y-auto">
      {history.map((l, i) => <div key={i}>{l}</div>)}
      <div className="flex"><span>$ </span><input autoFocus type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleCommand} className="bg-transparent outline-none flex-grow text-green-500 ml-2" /></div>
      <div ref={endRef} />
    </div>
  );
};

const BSOD = ({ onClick }) => (
  <div className="fixed inset-0 bg-[#0078d7] text-white font-mono p-10 z-[60] flex flex-col justify-center cursor-pointer" onClick={onClick}>
    <div className="text-8xl mb-4">:(</div>
    <h1 className="text-2xl">Your PC ran into a problem. Error: HIRE_SAMEER_NOW</h1>
  </div>
);

const DinoGame = ({ onExit }) => {
  const [score, setScore] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [gameOver] = useState(false);
  
  useEffect(() => {
    if(gameOver) return;
    const interval = setInterval(() => setScore(s => s + 1), 100);
    return () => clearInterval(interval);
  }, [gameOver]);
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white font-mono z-[60] fixed inset-0" onClick={() => !gameOver && setIsJumping(true)}>
       <h1 className="text-4xl mb-4">DINO MODE</h1>
       <div className="w-[600px] h-[200px] border-b-2 border-black relative overflow-hidden">
          <div className="absolute top-2 right-4">Score: {score}</div>
          <div className={`absolute w-10 h-10 bg-black left-10 transition-all duration-300 ${isJumping ? 'bottom-[100px]' : 'bottom-0'}`}></div>
          <div className={`absolute w-6 h-10 bg-red-500 bottom-0 animate-[ping_1s_infinite]`} style={{left: '400px'}}></div>
          {gameOver && <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white">GAME OVER</div>}
       </div>
       <button onClick={onExit} className="mt-4 underline">Exit</button>
    </div>
  );
};

const SystemStatus = ({ onClose }) => (
   <div className="fixed inset-0 bg-gray-900 z-[60] flex items-center justify-center text-green-500 font-mono p-10">
      <div className="w-full max-w-lg border border-green-500 p-6 rounded relative bg-black">
         <button onClick={onClose} className="absolute top-2 right-2 text-white">✕</button>
         <h2 className="text-xl border-b border-green-500 mb-4 pb-2">SYSTEM STATUS</h2>
         <div className="space-y-4">
            <div><div className="flex justify-between"><span>Creativity</span><span>99%</span></div><div className="h-2 bg-gray-700"><div className="h-full bg-green-500 w-[99%]"></div></div></div>
            <div><div className="flex justify-between"><span>Coffee</span><span>12% (CRITICAL)</span></div><div className="h-2 bg-gray-700"><div className="h-full bg-red-500 w-[12%]"></div></div></div>
            <div><div className="flex justify-between"><span>Sleep</span><span>Error 404</span></div><div className="h-2 bg-gray-700"></div></div>
         </div>
      </div>
   </div>
);

const AIAssistant = () => {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ text: "Hi! Ask me anything about Sameer.", sender: "bot" }]);
  const handleAsk = (q) => {
    setMsgs([...msgs, { text: q, sender: "user" }]);
    setTimeout(() => {
       let ans = "";
       if (q.includes("hire") || q.includes("available")) ans = "Yes! He is available for full-time roles & freelance.";
       else if (q.includes("stack") || q.includes("tech")) ans = "Expert in Python, Java, React, Android (Java), and Flask.";
       else if (q.includes("education") || q.includes("college")) ans = "He is studying CSE at Lovely Professional University (7.36 CGPA).";
       else if (q.includes("location")) ans = "Currently based in Jalandhar, Punjab, India.";
       else ans = "I am a simple AI. You should check his Resume in the Incognito tab!";
       setMsgs(prev => [...prev, { text: ans, sender: "bot" }]);
    }, 500);
  };
  return (
    <div className="fixed bottom-4 right-4 z-[55] flex flex-col items-end">
      {open && (
        <div className="bg-white dark:bg-gray-800 border shadow-xl rounded-lg w-80 mb-4 h-80 flex flex-col">
          <div className="bg-[#4285F4] text-white p-3 flex justify-between font-bold"><span>Sameer AI</span><span onClick={() => setOpen(false)} className="cursor-pointer">x</span></div>
          <div className="flex-grow p-3 overflow-y-auto space-y-2">
            {msgs.map((m, i) => <div key={i} className={`p-2 rounded text-sm max-w-[85%] ${m.sender === 'bot' ? 'bg-gray-100 dark:bg-gray-700 self-start' : 'bg-blue-100 self-end ml-auto'}`}>{m.text}</div>)}
          </div>
          <div className="p-2 border-t flex flex-wrap gap-1">
             <button onClick={() => handleAsk("Is he hired?")} className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-black">Status</button>
             <button onClick={() => handleAsk("Tech stack?")} className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-black">Skills</button>
             <button onClick={() => handleAsk("Education?")} className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-black">College</button>
             <button onClick={() => handleAsk("Location?")} className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-black">Location</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="w-14 h-14 bg-[#4285F4] rounded-full text-white text-2xl shadow-lg hover:scale-110 transition">🤖</button>
    </div>
  );
};

const APIPlayground = () => {
   const [json, setJson] = useState(null);
   const run = () => setJson({ name: "Sameer", status: "Available", skills: ["React", "Python"] });
   return (
      <div className="p-4 border rounded bg-gray-50 dark:bg-gray-900 font-mono text-sm">
         <div className="flex gap-2 mb-4"><span className="bg-green-600 text-white px-2 rounded">GET</span> <span>/api/v1/profile</span> <button onClick={run} className="bg-blue-500 text-white px-3 rounded">Send</button></div>
         {json && <pre className="bg-black text-green-400 p-4 rounded">{JSON.stringify(json, null, 2)}</pre>}
      </div>
   );
};

const VersusMode = ({ projects, onClose }) => (
   <div className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-10">
      <div className="bg-white dark:bg-gray-800 w-full max-w-4xl p-6 rounded-xl relative grid grid-cols-2 gap-8">
         <button onClick={onClose} className="absolute top-2 right-2 text-2xl dark:text-white">✕</button>
         {projects.map(p => (
            <div key={p.id} className="border p-4 rounded text-center dark:text-white">
               <h2 className="text-2xl font-bold mb-4">{p.title}</h2>
               <div className="text-4xl mb-4">{p.stats.stars} ⭐</div>
               <div className="text-xl mb-4">{p.stats.commits} Commits</div>
               <div className="mb-4">Complexity: {p.stats.complexity}</div>
               <div className="flex flex-wrap justify-center gap-2">{p.tech.map(t => <span key={t} className="bg-gray-200 dark:bg-gray-600 px-2 rounded text-sm text-black">{t}</span>)}</div>
            </div>
         ))}
      </div>
   </div>
);

const SalaryCalculator = () => {
   const [val, setVal] = useState(100000);
   return (
      <div className="border p-6 rounded-xl bg-white dark:bg-[#202124] text-center dark:text-white">
         <h3 className="text-lg font-bold mb-4">Salary Expectation Calculator</h3>
         <input type="range" min="10000" max="500000" step="5000" value={val} onChange={e => setVal(e.target.value)} className="w-full mb-4 accent-blue-600" />
         <div className="text-3xl font-bold mb-2">₹{parseInt(val).toLocaleString()} / mo</div>
         <div className="text-5xl">{val < 50000 ? '😢' : val < 200000 ? '😐' : '😎'}</div>
      </div>
   );
};

const FaceID = ({ onClose, onSuccess }) => {
  const [status, setStatus] = useState("Scanning...");
  useEffect(() => {
    setTimeout(() => setStatus("Identifying User..."), 1000);
    setTimeout(() => setStatus("Access Granted"), 2000);
    setTimeout(onSuccess, 2500);
  }, [onSuccess]);
  return (
    <div className="fixed inset-0 bg-black/90 z-[60] flex flex-col items-center justify-center text-white">
      <div className="w-64 h-64 border-2 border-blue-500 rounded-full flex items-center justify-center relative overflow-hidden animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/30 to-transparent animate-scan" style={{height:'100%'}}></div>
        <div className="text-6xl">👤</div>
      </div>
      <p className="mt-8 text-xl font-mono">{status}</p>
      <button onClick={onClose} className="mt-4 text-gray-500 text-sm">Cancel</button>
      <style>{`@keyframes scan { 0% {transform: translateY(-100%)} 100% {transform: translateY(100%)} } .animate-scan { animation: scan 1.5s infinite linear }`}</style>
    </div>
  );
};

const IncognitoResume = ({ onClose }) => (
  <div className="fixed inset-0 bg-[#202124] text-[#bdc1c6] z-[60] overflow-y-auto font-sans">
    <div className="max-w-4xl mx-auto p-8 bg-[#303134] min-h-screen shadow-2xl relative">
      <div className="absolute top-4 right-4 text-3xl cursor-pointer" onClick={onClose}>✕</div>
      <div className="flex items-center gap-4 border-b border-gray-600 pb-6 mb-6">
        <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center text-3xl">🕵️‍♂️</div>
        <div>
          <h1 className="text-3xl font-bold text-white">Sameer Khan</h1>
          <p>Full Stack Developer | LPU Student | SIH Finalist</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="col-span-2 space-y-6">
            <section>
               <h2 className="text-xl font-bold text-blue-400 border-b border-gray-600 mb-2 uppercase">Projects</h2>
               {data.projects.map(p => (
                  <div key={p.id} className="mb-4">
                     <h3 className="font-bold text-white">{p.title}</h3>
                     <p className="text-sm">{p.desc}</p>
                     <p className="text-xs text-gray-400 mt-1">Tech: {p.tech.join(", ")}</p>
                  </div>
               ))}
            </section>
         </div>
         <div className="space-y-6">
            <section>
               <h2 className="text-xl font-bold text-blue-400 border-b border-gray-600 mb-2 uppercase">Skills</h2>
               <div className="flex flex-wrap gap-2">
                  {data.skills.map(s => <span key={s.name} className="bg-gray-700 px-2 py-1 rounded text-sm">{s.name}</span>)}
               </div>
            </section>
            <section>
               <h2 className="text-xl font-bold text-blue-400 border-b border-gray-600 mb-2 uppercase">Contact</h2>
               <p>sameer1645khan@gmail.com</p>
               <p>+91-7007304393</p>
            </section>
         </div>
      </div>
    </div>
  </div>
);

// --- MAIN APP ---
function App() {
  const [view, setView] = useState('landing');
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [compareList, setCompareList] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [keysFound, setKeysFound] = useState(0);
  const [binaryMode, setBinaryMode] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [doodleFont, setDoodleFont] = useState("font-sans");
  const [showMic, setShowMic] = useState(false);
  const [showFaceID, setShowFaceID] = useState(false);
  const [selectedTime, setSelectedTime] = useState(null);
  const [isPixelMode, setIsPixelMode] = useState(false);
  const [showSecurity, setShowSecurity] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState(null);

  useEffect(() => {
      const fonts = ["font-sans", "font-serif", "font-mono", "italic", "font-bold"];
      setDoodleFont(fonts[Math.floor(Math.random() * fonts.length)]);
  }, []);

  // Konami Code
  const konami = useRef([]);
  useEffect(() => {
    const handler = (e) => {
      konami.current = [...konami.current, e.key].slice(-10);
      if(konami.current.join('').includes("ArrowUpArrowUpArrowDownArrowDown")) {
        triggerToast("GOD MODE UNLOCKED");
        window.confetti && window.confetti({ particleCount: 500 });
      }
      if(e.ctrlKey && e.shiftKey && e.key === 'N') setView('incognito');
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const triggerToast = (text) => {
    setAchievements(prev => [...prev, { id: Date.now(), text }]);
    setTimeout(() => setAchievements(prev => prev.slice(1)), 3000);
  };

  const findKey = (id) => {
      triggerToast(`Found Key ${id}/3!`);
      setKeysFound(prev => prev + 1);
      if(keysFound + 1 === 3) triggerToast("ALL KEYS FOUND! SECRET UNLOCKED!");
  };

  const handleSearch = (e) => {
    if ((e.key === 'Enter' || e.type === 'click')) {
      const q = searchQuery.toLowerCase();
      if (q.includes("barrel")) { setIsSpinning(true); setTimeout(() => setIsSpinning(false), 2000); return; }
      if (q.includes("dino")) { setView('dino'); return; }
      if (q.includes("crash")) { setView('bsod'); return; }
      if (q.includes("terminal")) { setView('terminal'); return; }
      if (q.includes("incognito")) { setView('incognito'); return; }
      if (q.includes("binary")) { setBinaryMode(!binaryMode); return; }
      if (q.includes("system")) { setView('system'); return; }
      setView('results');
      setActiveTab('all');
    }
  };

  const handleLucky = () => {
    if (window.confetti) window.confetti({ particleCount: 150, spread: 60 });
    triggerToast("Feeling Lucky!");
    setTimeout(() => {
      const random = data.projects[Math.floor(Math.random() * data.projects.length)];
      setRedirectUrl(random.url); 
    }, 800);
  };

  const toggleCompare = (p) => {
      if(compareList.find(c => c.id === p.id)) setCompareList(prev => prev.filter(c => c.id !== p.id));
      else {
         if(compareList.length < 2) setCompareList(prev => [...prev, p]);
         else triggerToast("Max 2 projects for Versus Mode");
      }
  };

  const toBinary = (txt) => binaryMode ? txt.split('').map(c => c.charCodeAt(0).toString(2)).join(' ').substring(0, 20) : txt;

  // View Handlers
  if (view === 'terminal') return <Terminal onClose={() => setView('landing')} />;
  if (view === 'bsod') return <BSOD onClick={() => setView('landing')} />;
  if (view === 'dino') return <DinoGame onExit={() => setView('landing')} />;
  if (view === 'system') return <SystemStatus onClose={() => setView('landing')} />;
  if (view === 'incognito') return <IncognitoResume onClose={() => setView('landing')} />;
  if (showFaceID) return <FaceID onClose={() => setShowFaceID(false)} onSuccess={() => { setShowFaceID(false); triggerToast("Recruiter Access Granted"); }} />;

  // Wrapper for Pixel Mode with forced mobile layout
  const ContentView = ({ isMobile }) => (
      <div className={`flex flex-col min-h-screen ${isMobile ? 'h-full w-full' : ''}`}>
             <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-[#171717] sticky top-0 z-20 pt-5 px-4 md:px-8 pb-0">
                <div className={`flex items-center mb-4 gap-4 ${isMobile ? 'justify-between' : 'md:gap-6'}`}>
                   <h1 className="text-2xl font-bold cursor-pointer" onClick={() => setView('landing')}><span className="text-[#4285F4]">S</span>ameer</h1>
                   <div className={`flex-grow max-w-2xl ${isMobile ? 'hidden' : 'hidden md:block'}`}>
                      <div className="flex items-center border border-gray-200 dark:border-gray-600 px-4 py-2 rounded-full bg-white dark:bg-[#202124]">
                         <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="flex-grow bg-transparent dark:text-white outline-none" />
                         <div onClick={() => setShowSecurity(true)} className="ml-2 text-green-600 cursor-pointer text-lg hover:scale-110 transition" title="Security Audit">🔒</div>
                      </div>
                   </div>
                   {!isMobile && (
                     <>
                        <button onClick={() => setView('incognito')} className="text-xl">🕵️‍♂️</button>
                        <button onClick={() => setDarkMode(!darkMode)} className="text-xl">{darkMode ? '☀️' : '🌙'}</button>
                     </>
                   )}
                </div>
                <div className="flex space-x-6 text-sm text-gray-500 dark:text-gray-400 ml-0 md:ml-32 overflow-x-auto no-scrollbar pb-2">
                   {['all', 'network', 'source', 'dev', 'finance', 'meet', 'maps', 'scholar', 'shopping'].map((tab) => (
                      <button 
                        key={tab} 
                        onClick={() => setActiveTab(tab)} 
                        className={`pb-3 border-b-[3px] capitalize whitespace-nowrap ${isMobile ? 'text-xs px-2' : ''} ${activeTab === tab ? 'text-[#4285F4] border-[#4285F4] font-medium' : 'border-transparent'}`}
                      >
                        {toBinary(tab)}
                      </button>
                   ))}
                </div>
             </div>

             <div className={`flex ${isMobile ? 'flex-col p-2' : 'flex-col md:flex-row max-w-7xl mx-auto px-4'} mt-6 z-10 relative flex-grow w-full`}>
                <div className={`w-full ${isMobile ? '' : 'md:w-3/5 md:pr-10'} pb-20`}>
                   
                   {searchQuery.toLowerCase().includes("best developer") && (
                      <div className="text-[#DB4437] italic mb-4">Did you mean: <span className="text-[#1a0dab] font-bold cursor-pointer" onClick={() => setSearchQuery("Sameer Khan")}>Sameer Khan</span>?</div>
                   )}

                   {activeTab === 'all' && (
                     <>
                        {data.projects.map(p => (
                           <div key={p.id} className="mb-8 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-[#202124] transition group">
                              <div className="text-sm dark:text-gray-400">{p.displayLink}</div>
                              <h3 
                                onClick={() => setRedirectUrl(p.url)}
                                className="text-xl text-[#1a0dab] dark:text-[#8ab4f8] hover:underline cursor-pointer"
                              >
                                {p.title}
                              </h3>
                              <p className="text-sm dark:text-gray-300">{p.desc}</p>
                              <div className="flex gap-2 mt-2">
                                 <button onClick={(e) => {e.stopPropagation(); toggleCompare(p);}} className="text-xs border px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white">
                                    {compareList.find(c => c.id === p.id) ? "Remove" : "Versus"}
                                 </button>
                              </div>
                           </div>
                        ))}
                     </>
                   )}
                   
                   {activeTab === 'network' && <NetworkGraph isMobile={isMobile} />}
                   {activeTab === 'source' && <VSCodeIDE />}
                   {activeTab === 'dev' && <APIPlayground />}
                   
                   {activeTab === 'finance' && (
                      <div className="space-y-6">
                         <div className="border p-4 rounded bg-white dark:bg-[#202124]">
                            <h3 className="font-bold dark:text-white">Interest Trend</h3>
                            <div className="flex justify-between text-xs text-gray-500 mb-1"><span>100</span><span>Interest</span></div>
                            <div className="flex items-end h-32 gap-1 border-l border-b border-gray-300 dark:border-gray-600">
                               {[10,30,20,50,40,70,60,90,80,100].map((h,i) => <div key={i} className="bg-[#4285F4] flex-1 rounded-t" style={{height: `${h}%`}}></div>)}
                            </div>
                            <div className="flex justify-between text-xs text-gray-500 mt-1"><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2025</span></div>
                         </div>
                         <SalaryCalculator />
                      </div>
                   )}
                   
                   {activeTab === 'meet' && (
                      <div className="border p-8 rounded bg-white dark:bg-[#202124] text-center">
                         <h2 className="text-2xl mb-4 dark:text-white">Book a Meeting</h2>
                         <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                            {["10:00 AM", "12:30 PM", "04:00 PM"].map(t => (
                               <button key={t} onClick={() => setSelectedTime(t)} className={`border p-2 rounded hover:bg-[#4285F4] hover:text-white dark:text-gray-300 ${selectedTime === t ? 'bg-[#4285F4] text-white' : ''}`}>{t}</button>
                            ))}
                         </div>
                         <button onClick={() => selectedTime && triggerToast("Meeting Confirmed!")} className="mt-6 bg-[#4285F4] text-white px-6 py-2 rounded disabled:opacity-50" disabled={!selectedTime}>Confirm Schedule</button>
                      </div>
                   )}
                   
                   {activeTab === 'maps' && (
                      <div className="bg-white dark:bg-[#202124] rounded-xl p-6 border dark:border-gray-700">
                         <h2 className="text-3xl font-light dark:text-white">LPU Campus</h2>
                         <div className="w-full h-64 bg-gray-200 mt-4 rounded-lg overflow-hidden">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3410.726564801024!2d75.7029544151361!3d31.2559925814578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5f5e9c489cf3%3A0x4049a5409d53c300!2sLovely%20Professional%20University!5e0!3m2!1sen!2sin!4v1634567890123!5m2!1sen!2sin" width="100%" height="100%" style={{border:0}} loading="lazy" title="LPU Map"></iframe>
                         </div>
                         <div className="mt-4 space-y-4">
                            {data.reviews.map(r => (
                               <div key={r.id} className="border-b dark:border-gray-700 pb-2"><div className="font-bold dark:text-white">{r.name}</div><div className="text-[#F4B400] text-xs">⭐⭐⭐⭐⭐</div><div className="text-sm dark:text-gray-300">{r.text}</div></div>
                            ))}
                         </div>
                      </div>
                   )}
                   
                   {activeTab === 'scholar' && (
                      <div className="space-y-4">{data.scholar.map(s => <div key={s.id}><h3 className="text-[#1a0dab] font-medium hover:underline cursor-pointer">{s.title}</h3><div className="text-[#0F9D58] dark:text-green-400 text-sm">{s.authors}</div><div className="text-xs text-gray-500">{s.cite}</div></div>)}</div>
                   )}
                   
                   {activeTab === 'shopping' && (
                      <div className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'} gap-4`}>
                        {data.services.map(service => (
                           <div key={service.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:shadow-lg dark:hover:bg-[#202124] transition cursor-pointer bg-white dark:bg-[#171717]">
                              <div className="h-40 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center mb-4"><img src={service.img} alt={service.title} className="w-16 h-16" /></div>
                              <h3 className="font-medium text-lg mb-1 dark:text-white">{service.title}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{service.desc}</p>
                              <div className="flex items-center text-xs text-gray-500"><span className="text-[#F4B400] text-sm mr-1">★★★★★</span><span>{service.rating} {service.reviews}</span></div>
                           </div>
                        ))}
                      </div>
                   )}
                </div>

                {/* SIDEBAR - Hidden in Mobile Mode */}
                {!isMobile && (
                <div className="hidden md:block w-[350px]">
                   <div className="border border-gray-200 dark:border-gray-700 p-4 rounded bg-white dark:bg-[#202124] shadow-sm sticky top-32">
                      <div className="flex gap-4 mb-4"><div className="w-16 h-16 bg-gradient-to-tr from-green-400 to-blue-500 rounded flex items-center justify-center text-white text-3xl font-bold">SK</div><div><h2 className="text-xl dark:text-white">Sameer Khan</h2><p className="text-sm text-gray-500">Student & Dev</p></div></div>
                      <p className="text-sm dark:text-gray-300 mb-4">LPU Student. SIH Finalist. Full Stack Wizard.</p>
                      <div className="mt-4 border-t dark:border-gray-700 pt-4 text-center">
                         <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BEGIN%3AVCARD%0AVERSION%3A3.0%0AN%3AKhan%3BSameer%0ATEL%3A%2B917007304393%0AEMAIL%3Asameer1645khan%40gmail.com%0AEND%3AVCARD" alt="Contact QR" className="mx-auto w-32 h-32 mb-2"/>
                         <p className="text-xs text-gray-500">Scan to add contact</p>
                      </div>
                   </div>
                </div>
                )}
             </div>
  </div>
  );

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className={`min-h-screen flex flex-col transition-all duration-500 dark:bg-[#171717] dark:text-white bg-white text-gray-800 font-sans relative overflow-x-hidden ${isSpinning ? 'rotate-[360deg]' : ''}`}>
        
        {darkMode && <MatrixRain />}
        <AIAssistant />
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[70] space-y-2">
           {achievements.map(a => <div key={a.id} className="bg-black text-yellow-400 px-4 py-2 rounded-full font-bold animate-bounce">🏆 {a.text}</div>)}
        </div>
        {keysFound < 3 && (
           <>
             <div onClick={() => findKey(1)} className="absolute top-10 left-10 text-xl cursor-pointer opacity-10 hover:opacity-100">🔑</div>
             <div onClick={() => findKey(2)} className="absolute bottom-20 right-20 text-xl cursor-pointer opacity-10 hover:opacity-100">🔑</div>
             <div onClick={() => findKey(3)} className="absolute top-1/2 right-10 text-xl cursor-pointer opacity-10 hover:opacity-100">🔑</div>
           </>
        )}
        {compareList.length === 2 && <VersusMode projects={compareList} onClose={() => setCompareList([])} />}
        {showSecurity && <SecurityModal onClose={() => setShowSecurity(false)} />}
        {redirectUrl && <RedirectModal url={redirectUrl} onClose={() => setRedirectUrl(null)} />}
        {showCaptcha && (
           <div className="fixed inset-0 bg-black/50 z-[80] flex items-center justify-center">
              <div className="bg-white p-6 rounded shadow-xl">
                 <h2 className="text-lg font-bold mb-4">Security Check</h2>
                 <div className="grid grid-cols-2 gap-2 mb-4">
                    {[1,2,3,4].map(i => <div key={i} className="w-20 h-20 bg-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-300">Code</div>)}
                 </div>
                 <button onClick={() => {setShowCaptcha(false); triggerToast("Human Verified");}} className="bg-[#4285F4] text-white px-4 py-2 rounded w-full">Verify</button>
              </div>
           </div>
        )}
        {showMic && (
          <div className="fixed inset-0 bg-white/95 dark:bg-[#202124]/95 z-50 flex flex-col items-center justify-center cursor-pointer" onClick={() => setShowMic(false)}>
            <div className="w-20 h-20 bg-[#DB4437] rounded-full flex items-center justify-center animate-pulse shadow-[0_0_0_20px_rgba(239,68,68,0.2)]"><span className="text-4xl">🎤</span></div>
            <p className="mt-8 text-2xl text-gray-500">Listening... (Voice Assistant 2.0)</p>
          </div>
        )}

        {/* --- LANDING --- */}
        {view === 'landing' && (
          <div className="flex flex-col h-screen">
             <div className="flex justify-end p-5 items-center space-x-4 z-10">
                <button onClick={() => setShowFaceID(true)} className="bg-[#4285F4] text-white px-4 py-1.5 rounded text-sm">Sign In</button>
                <button onClick={() => setView('incognito')} className="text-2xl">🕵️‍♂️</button>
                <button onClick={() => setDarkMode(!darkMode)} className="text-xl">{darkMode ? '☀️' : '🌙'}</button>
             </div>
             <div className="flex flex-col items-center justify-center flex-grow px-4 -mt-20">
                <h1 className={`text-6xl md:text-9xl font-bold mb-8 tracking-tighter flex select-none ${doodleFont} cursor-pointer`} onClick={() => triggerToast("Doodle Style Changed")}>
                  {['S','a','m','e','e','r'].map((char, i) => (
                    <span 
                      key={i} 
                      className={`inline-block animate-bounce hover:animate-[bounce_0.2s_infinite] ${
                        ["text-[#4285F4]", "text-[#DB4437]", "text-[#F4B400]", "text-[#4285F4]", "text-[#0F9D58]", "text-[#DB4437]"][i]
                      }`}
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      {char}
                    </span>
                  ))}
                </h1>
                <div className="w-full max-w-[584px] relative group">
                   <div className="flex items-center border border-gray-200 dark:border-gray-600 shadow hover:shadow-lg dark:bg-[#202124] bg-white px-5 py-3 rounded-full transition-all">
                      <span className="text-gray-400 mr-3">🔍</span>
                      <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={handleSearch} className="flex-grow focus:outline-none text-lg bg-transparent dark:text-white" placeholder={toBinary("Search Sameer Khan...")} />
                      <span onClick={() => setShowMic(true)} className="text-[#4285F4] text-xl cursor-pointer">🎤</span>
                   </div>
                </div>
                <div className="mt-8 space-x-3">
                   <button onClick={handleSearch} className="px-4 py-2 bg-gray-50 dark:bg-[#303134] border border-transparent hover:border-gray-300 rounded text-sm">{toBinary("Google Search")}</button>
                   <button onClick={handleLucky} className="px-4 py-2 bg-gray-50 dark:bg-[#303134] border border-transparent hover:border-gray-300 rounded text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">{toBinary("I'm Feeling Lucky")}</button>
                </div>
             </div>
          </div>
        )}

        {/* --- RESULTS --- */}
        {view === 'results' && (
            isPixelMode 
            ? <PixelFrame onClose={() => setIsPixelMode(false)}><ContentView isMobile={true} /></PixelFrame> 
            : <ContentView isMobile={false} />
        )}
        
        {!isPixelMode && view === 'results' && (
          <button 
            onClick={() => setIsPixelMode(true)} 
            className="fixed bottom-20 right-8 z-50 bg-black text-white px-4 py-2 rounded-full shadow-lg font-bold hover:bg-gray-800 transition flex items-center gap-2"
          >
              <span>📱</span> View on Pixel
          </button>
        )}

      </div>
    </div>
  );
}

export default App;