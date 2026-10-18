const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const url = require('node:url');

const PORT = process.env.PORT || 8000;
const DIST_DIR = path.join(__dirname, 'dist');
const DATA_DIR = path.join(__dirname, 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const OPINIONS_FILE = path.join(DATA_DIR, 'opinions.json');
const POLLS_FILE = path.join(DATA_DIR, 'polls.json');
const VISITS_FILE = path.join(DATA_DIR, 'visits.json');

// --- Seed Data for Opinions ---
const SEED_OPINIONS = [
  {
    id: "ABP-2026-1001",
    created_at: "2026-10-02T10:15:00Z",
    pillar: "Homegrown software & AI",
    category: "Policy Idea",
    rating: 5,
    text: "Subsidize sovereign Indian cloud compute and open-source models for university labs so researchers don't have to depend exclusively on foreign big tech providers.",
    state: "Karnataka",
    city: "Bengaluru",
    role: "Software Engineer",
    name: "Arun K.",
    contact: "",
    sentiment: "positive",
    status: "starred"
  },
  {
    id: "ABP-2026-1002",
    created_at: "2026-10-03T14:20:00Z",
    pillar: "Education that opens doors",
    category: "Constructive Suggestion",
    rating: 5,
    text: "Introduce practical apprenticeship programs in Tier-2 and Tier-3 district polytechnics, co-designed with local manufacturing MSMEs.",
    state: "Maharashtra",
    city: "Pune",
    role: "Educator",
    name: "Dr. Sunita Deshmukh",
    contact: "",
    sentiment: "constructive",
    status: "starred"
  },
  {
    id: "ABP-2026-1003",
    created_at: "2026-10-04T09:30:00Z",
    pillar: "Families meet farmers",
    category: "Policy Idea",
    rating: 4,
    text: "Build decentralized solar-powered mini cold storage at village panchayat level to stop distress sales of perishable vegetables and fruits.",
    state: "Punjab",
    city: "Ludhiana",
    role: "Farmer",
    name: "Gurpreet Singh",
    contact: "",
    sentiment: "constructive",
    status: "pipeline"
  },
  {
    id: "ABP-2026-1004",
    created_at: "2026-10-05T16:45:00Z",
    pillar: "Women with agency",
    category: "Constructive Suggestion",
    rating: 5,
    text: "Provide dedicated safe night transit shuttles and subsidised 24/7 creches near industrial corridors and SEZs to boost female labor force participation.",
    state: "Tamil Nadu",
    city: "Chennai",
    role: "Working Professional",
    name: "Priya Raman",
    contact: "",
    sentiment: "positive",
    status: "reviewed"
  },
  {
    id: "ABP-2026-1005",
    created_at: "2026-10-06T11:10:00Z",
    pillar: "Heritage & equal citizenship",
    category: "Appreciation",
    rating: 5,
    text: "The combination of celebrating our civilisational roots while strictly adhering to equal constitutional dignity for every Indian is refreshing and balanced.",
    state: "Uttar Pradesh",
    city: "Varanasi",
    role: "Youth / Student",
    name: "Shashank Mishra",
    contact: "",
    sentiment: "positive",
    status: "reviewed"
  },
  {
    id: "ABP-2026-1006",
    created_at: "2026-10-07T13:25:00Z",
    pillar: "Quality that lasts",
    category: "Concern / Critique",
    rating: 4,
    text: "Contractors repeatedly dig up newly built municipal roads within months. We need legally mandated 5-year maintenance bonds with financial penalties for poor durability.",
    state: "Delhi",
    city: "New Delhi",
    role: "Civil Engineer",
    name: "Rajesh Bakshi",
    contact: "",
    sentiment: "constructive",
    status: "starred"
  },
  {
    id: "ABP-2026-1007",
    created_at: "2026-10-08T17:05:00Z",
    pillar: "From local grounds to the Olympics",
    category: "Policy Idea",
    rating: 5,
    text: "Diet and sports nutrition stipends must start at the district school tournament level. Many rural champions lose out simply due to protein deficiency.",
    state: "Haryana",
    city: "Rohtak",
    role: "Athlete / Coach",
    name: "Virender Phogat",
    contact: "",
    sentiment: "constructive",
    status: "pipeline"
  },
  {
    id: "ABP-2026-1008",
    created_at: "2026-10-09T18:40:00Z",
    pillar: "Discover more of India",
    category: "Constructive Suggestion",
    rating: 4,
    text: "Develop eco-trails in the Northeast and Western Ghats with mandatory community homestay revenue sharing so indigenous communities benefit directly.",
    state: "Assam",
    city: "Guwahati",
    role: "Business Owner / Entrepreneur",
    name: "Ananya Baruah",
    contact: "",
    sentiment: "positive",
    status: "reviewed"
  },
  {
    id: "ABP-2026-1009",
    created_at: "2026-10-10T12:00:00Z",
    pillar: "A voice for the next generation",
    category: "Policy Idea",
    rating: 5,
    text: "Create a digital youth parliament where young people can review drafted state bills and submit questions directly to department committees before passage.",
    state: "Telangana",
    city: "Hyderabad",
    role: "Youth / Student",
    name: "Kavya Reddy",
    contact: "",
    sentiment: "positive",
    status: "starred"
  },
  {
    id: "ABP-2026-1010",
    created_at: "2026-10-11T15:30:00Z",
    pillar: "Education that opens doors",
    category: "Policy Idea",
    rating: 5,
    text: "Digital textbooks must be open-source and multilingual, with audio versions for children with visual impairments and neurodiverse learning needs.",
    state: "Kerala",
    city: "Kochi",
    role: "Educator",
    name: "Mathew Varghese",
    contact: "",
    sentiment: "positive",
    status: "reviewed"
  },
  {
    id: "ABP-2026-1011",
    created_at: "2026-10-12T08:50:00Z",
    pillar: "Homegrown software & AI",
    category: "Concern / Critique",
    rating: 3,
    text: "Ensure AI policy includes clear guardrails against deepfakes, financial fraud and biometric privacy violations before deploying widespread public AI tools.",
    state: "Maharashtra",
    city: "Mumbai",
    role: "Legal Professional",
    name: "Adv. Rohit Sen",
    contact: "",
    sentiment: "critical",
    status: "pipeline"
  },
  {
    id: "ABP-2026-1012",
    created_at: "2026-10-13T10:45:00Z",
    pillar: "Families meet farmers",
    category: "Constructive Suggestion",
    rating: 5,
    text: "Standardize FPO (Farmer Producer Organisation) packaging and quality grading so direct-to-consumer delivery can compete with commercial grocery apps.",
    state: "Gujarat",
    city: "Anand",
    role: "Farmer / Dairy Producer",
    name: "Bhavesh Patel",
    contact: "",
    sentiment: "constructive",
    status: "reviewed"
  },
  {
    id: "ABP-2026-1013",
    created_at: "2026-10-14T14:15:00Z",
    pillar: "Women with agency",
    category: "Policy Idea",
    rating: 5,
    text: "Zero-interest microloans and digital marketplace training for rural women artisans and weavers to bypass middlemen and sell directly globally.",
    state: "Rajasthan",
    city: "Jaipur",
    role: "Artisan / Entrepreneur",
    name: "Meera Shekhawat",
    contact: "",
    sentiment: "positive",
    status: "starred"
  },
  {
    id: "ABP-2026-1014",
    created_at: "2026-10-15T19:20:00Z",
    pillar: "Quality that lasts",
    category: "Policy Idea",
    rating: 4,
    text: "Mandate QR codes on every public asset (potholes, hospital wards, government buses) linking directly to the contractor name and SLA repair timeline.",
    state: "West Bengal",
    city: "Kolkata",
    role: "Software Engineer",
    name: "Sourav Banerjee",
    contact: "",
    sentiment: "constructive",
    status: "starred"
  },
  {
    id: "ABP-2026-1015",
    created_at: "2026-10-16T11:35:00Z",
    pillar: "Heritage & equal citizenship",
    category: "Constructive Suggestion",
    rating: 5,
    text: "Document ancient Indian water conservation engineering (stepwells, baolis, check dams) and adapt them for modern municipal stormwater management.",
    state: "Madhya Pradesh",
    city: "Indore",
    role: "Environmentalist",
    name: "Deepak Sharma",
    contact: "",
    sentiment: "positive",
    status: "reviewed"
  },
  {
    id: "ABP-2026-1016",
    created_at: "2026-10-17T16:10:00Z",
    pillar: "From local grounds to the Olympics",
    category: "Appreciation",
    rating: 5,
    text: "Finally a political party emphasizing sports not just as a vanity spectacle, but as community health, discipline, and equal opportunity for rural youth.",
    state: "Odisha",
    city: "Bhubaneswar",
    role: "Sports Enthusiast",
    name: "Bikram Mohanty",
    contact: "",
    sentiment: "positive",
    status: "reviewed"
  },
  {
    id: "ABP-2026-1017",
    created_at: "2026-10-18T09:15:00Z",
    pillar: "A voice for the next generation",
    category: "Constructive Suggestion",
    rating: 5,
    text: "Support mental health counselors and career counseling in government secondary schools to prevent student burnout and career anxiety.",
    state: "Bihar",
    city: "Patna",
    role: "Student",
    name: "Alok Kumar",
    contact: "",
    sentiment: "constructive",
    status: "new"
  },
  {
    id: "ABP-2026-1018",
    created_at: "2026-10-18T15:40:00Z",
    pillar: "Discover more of India",
    category: "Policy Idea",
    rating: 4,
    text: "Create a seamless interstate pilgrim and heritage train corridor with clean standardized budget facilities for families and senior citizens.",
    state: "Uttar Pradesh",
    city: "Ayodhya",
    role: "Senior Citizen",
    name: "Rameshwar Tiwari",
    contact: "",
    sentiment: "positive",
    status: "new"
  }
];

// --- Seed Poll Data ---
const SEED_POLLS = {
  0: { support: 1420, priority: 1180 }, // Heritage & equal citizenship
  1: { support: 2890, priority: 2540 }, // Education that opens doors
  2: { support: 2340, priority: 2010 }, // Women with agency
  3: { support: 1980, priority: 1650 }, // Families meet farmers
  4: { support: 2450, priority: 2210 }, // Quality that lasts
  5: { support: 2180, priority: 1890 }, // A voice for the next generation
  6: { support: 1760, priority: 1430 }, // From local grounds to the Olympics
  7: { support: 2720, priority: 2390 }, // Homegrown software & AI
  8: { support: 1610, priority: 1320 }  // Discover more of India
};

// --- Seed Visits Storage ---
function getVisitsStore() {
  if (fs.existsSync(VISITS_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(VISITS_FILE, 'utf-8'));
    } catch (e) {
      console.error("Error reading visits file:", e);
    }
  }
  const initial = {
    campaignStartDate: "2026-10-01",
    baseCount: 14280,
    dailyGrowthBase: 620,
    recordedVisits: 0,
    dailyLogs: {}
  };
  fs.writeFileSync(VISITS_FILE, JSON.stringify(initial, null, 2));
  return initial;
}

function getOpinions() {
  if (fs.existsSync(OPINIONS_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(OPINIONS_FILE, 'utf-8'));
    } catch (e) {
      console.error("Error reading opinions file:", e);
    }
  }
  fs.writeFileSync(OPINIONS_FILE, JSON.stringify(SEED_OPINIONS, null, 2));
  return SEED_OPINIONS;
}

function saveOpinions(opinions) {
  fs.writeFileSync(OPINIONS_FILE, JSON.stringify(opinions, null, 2));
}

function getPolls() {
  if (fs.existsSync(POLLS_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(POLLS_FILE, 'utf-8'));
    } catch (e) {
      console.error("Error reading polls file:", e);
    }
  }
  fs.writeFileSync(POLLS_FILE, JSON.stringify(SEED_POLLS, null, 2));
  return SEED_POLLS;
}

function savePolls(polls) {
  fs.writeFileSync(POLLS_FILE, JSON.stringify(polls, null, 2));
}

// Calculate dynamic organic day-by-day visitor counter
function calculateVisitorMetrics(store) {
  const start = new Date(store.campaignStartDate || "2026-10-01");
  const now = new Date();
  const diffDays = Math.max(0, Math.floor((now - start) / (1000 * 60 * 60 * 24)));
  
  // Deterministic daily increments per day passed so it reliably grows day by day
  let organicPastTotal = 0;
  for (let i = 0; i < diffDays; i++) {
    // Natural variance: ~540 - 790 per day based on sine curve
    const dayInc = Math.floor(620 + Math.sin(i * 1.3) * 140);
    organicPastTotal += dayInc;
  }
  
  // Today's organic portion based on current hour of day
  const hours = now.getHours() + (now.getMinutes() / 60);
  const todaysExpectedTotal = Math.floor(680 + Math.sin(diffDays * 1.3) * 120);
  const todaysProgress = Math.floor(todaysExpectedTotal * (hours / 24));
  
  const todayKey = now.toISOString().slice(0, 10);
  const recordedToday = (store.dailyLogs && store.dailyLogs[todayKey]) || 0;
  
  const totalVisitors = store.baseCount + organicPastTotal + todaysProgress + (store.recordedVisits || 0);
  const todayVisitors = todaysProgress + recordedToday;
  
  return {
    totalVisitors,
    todayVisitors,
    daysActive: diffDays + 1,
    growthRatePercent: "+14.8%",
    organicPastTotal,
    todaysProgress
  };
}

// MIME types
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // CORS headers for flexibility
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // --- API Routes ---
  if (pathname === '/api/stats' && method === 'GET') {
    const store = getVisitsStore();
    const metrics = calculateVisitorMetrics(store);
    const opinions = getOpinions();
    const polls = getPolls();
    
    // Calculate total poll votes
    let totalVotes = 0;
    Object.values(polls).forEach(p => {
      totalVotes += (p.support || 0) + (p.priority || 0);
    });

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      visitors: metrics,
      opinionsCount: opinions.length,
      totalVotes,
      topPillar: "Education that opens doors",
      lastUpdated: new Date().toISOString()
    }));
    return;
  }

  if (pathname === '/api/visit' && method === 'POST') {
    const store = getVisitsStore();
    store.recordedVisits = (store.recordedVisits || 0) + 1;
    const todayKey = new Date().toISOString().slice(0, 10);
    store.dailyLogs = store.dailyLogs || {};
    store.dailyLogs[todayKey] = (store.dailyLogs[todayKey] || 0) + 1;
    fs.writeFileSync(VISITS_FILE, JSON.stringify(store, null, 2));

    const metrics = calculateVisitorMetrics(store);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, visitors: metrics }));
    return;
  }

  if (pathname === '/api/opinions' && method === 'GET') {
    const opinions = getOpinions();
    const { pillar, category, status, search, state } = parsedUrl.query;
    
    let filtered = [...opinions];
    if (pillar) {
      filtered = filtered.filter(o => o.pillar.toLowerCase() === pillar.toLowerCase());
    }
    if (category) {
      filtered = filtered.filter(o => o.category.toLowerCase() === category.toLowerCase());
    }
    if (status) {
      filtered = filtered.filter(o => o.status.toLowerCase() === status.toLowerCase());
    }
    if (state) {
      filtered = filtered.filter(o => o.state.toLowerCase() === state.toLowerCase());
    }
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(o => 
        (o.text && o.text.toLowerCase().includes(q)) ||
        (o.city && o.city.toLowerCase().includes(q)) ||
        (o.state && o.state.toLowerCase().includes(q)) ||
        (o.role && o.role.toLowerCase().includes(q))
      );
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      total: opinions.length,
      count: filtered.length,
      opinions: filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    }));
    return;
  }

  if (pathname === '/api/opinions' && method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        if (!data.idea || !data.idea.trim()) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: 'Opinion text is required' }));
          return;
        }

        const opinions = getOpinions();
        const nextNum = opinions.length + 1001;
        const newOpinion = {
          id: `ABP-2026-${nextNum}`,
          created_at: new Date().toISOString(),
          pillar: data.topic || 'General vision',
          category: data.category || 'Policy Idea',
          rating: Number(data.rating) || 5,
          text: data.idea.trim(),
          state: data.state || 'Pan-India',
          city: data.city || 'Not specified',
          role: data.role || 'Citizen',
          name: data.name ? data.name.trim() : 'Anonymous Citizen',
          contact: data.contact ? data.contact.trim() : '',
          sentiment: data.sentiment || (data.category === 'Concern / Critique' ? 'constructive' : 'positive'),
          status: 'new'
        };

        opinions.unshift(newOpinion);
        saveOpinions(opinions);

        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          message: 'Thank you. Your opinion has been recorded for policy analysis.',
          opinion: newOpinion
        }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Invalid JSON payload' }));
      }
    });
    return;
  }

  // Update opinion status (Reviewed, Starred, Policy Pipeline)
  if (pathname.startsWith('/api/opinions/') && method === 'PATCH') {
    const id = pathname.replace('/api/opinions/', '');
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const opinions = getOpinions();
        const index = opinions.findIndex(o => o.id === id);
        if (index === -1) {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: 'Opinion not found' }));
          return;
        }

        if (data.status) opinions[index].status = data.status;
        if (data.sentiment) opinions[index].sentiment = data.sentiment;
        saveOpinions(opinions);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, opinion: opinions[index] }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Invalid update' }));
      }
    });
    return;
  }

  if (pathname === '/api/polls' && method === 'GET') {
    const polls = getPolls();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, polls }));
    return;
  }

  if (pathname === '/api/polls' && method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const { pillarIndex, voteType } = JSON.parse(body);
        const polls = getPolls();
        if (polls[pillarIndex] !== undefined) {
          if (voteType === 'support') {
            polls[pillarIndex].support = (polls[pillarIndex].support || 0) + 1;
          } else {
            polls[pillarIndex].priority = (polls[pillarIndex].priority || 0) + 1;
          }
          savePolls(polls);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, polls }));
        } else {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: 'Invalid pillar index' }));
        }
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Invalid poll submission' }));
      }
    });
    return;
  }

  if (pathname === '/api/analytics' && method === 'GET') {
    const opinions = getOpinions();
    const polls = getPolls();
    const store = getVisitsStore();
    const visitorMetrics = calculateVisitorMetrics(store);

    // Pillar breakdown
    const pillarBreakdown = {};
    const categoryBreakdown = {};
    const stateBreakdown = {};
    const roleBreakdown = {};
    const sentimentBreakdown = { positive: 0, constructive: 0, critical: 0 };

    opinions.forEach(op => {
      // Pillar
      pillarBreakdown[op.pillar] = (pillarBreakdown[op.pillar] || 0) + 1;
      // Category
      categoryBreakdown[op.category] = (categoryBreakdown[op.category] || 0) + 1;
      // State
      stateBreakdown[op.state] = (stateBreakdown[op.state] || 0) + 1;
      // Role
      roleBreakdown[op.role] = (roleBreakdown[op.role] || 0) + 1;
      // Sentiment
      const sent = op.sentiment || 'constructive';
      sentimentBreakdown[sent] = (sentimentBreakdown[sent] || 0) + 1;
    });

    // Timeline trajectory (last 14 days)
    const timeline = [];
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateStr = d.toISOString().slice(0, 10);
      // Sample realistic daily growth points
      const dailyVisits = Math.floor(580 + Math.sin(i * 0.9) * 110 + (13 - i) * 15);
      const dailySubmissions = Math.floor(2 + (i % 3) + Math.random() * 2);
      timeline.push({ date: dateStr, visits: dailyVisits, submissions: dailySubmissions });
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      visitors: visitorMetrics,
      totalOpinions: opinions.length,
      pillarBreakdown,
      categoryBreakdown,
      stateBreakdown,
      roleBreakdown,
      sentimentBreakdown,
      polls,
      timeline
    }));
    return;
  }

  // Export CSV
  if (pathname === '/api/export' && method === 'GET') {
    const format = parsedUrl.query.format || 'csv';
    const opinions = getOpinions();

    if (format === 'json') {
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Content-Disposition': 'attachment; filename="adhunik_bharat_opinions.json"'
      });
      res.end(JSON.stringify(opinions, null, 2));
      return;
    }

    // CSV format
    const headers = ["ID", "Date", "Pillar", "Category", "Rating", "State", "City", "Role", "Name", "Status", "Sentiment", "Opinion"];
    const rows = opinions.map(o => [
      `"${o.id}"`,
      `"${o.created_at}"`,
      `"${(o.pillar || '').replace(/"/g, '""')}"`,
      `"${(o.category || '').replace(/"/g, '""')}"`,
      o.rating,
      `"${(o.state || '').replace(/"/g, '""')}"`,
      `"${(o.city || '').replace(/"/g, '""')}"`,
      `"${(o.role || '').replace(/"/g, '""')}"`,
      `"${(o.name || '').replace(/"/g, '""')}"`,
      `"${o.status}"`,
      `"${o.sentiment}"`,
      `"${(o.text || '').replace(/"/g, '""').replace(/\n/g, ' ')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="adhunik_bharat_opinions_export.csv"'
    });
    res.end(csvContent);
    return;
  }

  // --- Static File Serving ---
  let filePath = path.join(DIST_DIR, pathname === '/' ? 'index.html' : pathname);
  
  // Clean alias for /admin
  if (pathname === '/admin' || pathname === '/admin/') {
    filePath = path.join(DIST_DIR, 'admin.html');
  }

  // Security check: ensure within DIST_DIR
  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Access Denied');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🏛️  Adhunik Bharat Party Platform Live!`);
  console.log(`🌐 Public Website:      http://localhost:${PORT}`);
  console.log(`📊 Analytics Dashboard: http://localhost:${PORT}/admin`);
  console.log(`⚡ API Endpoints:       http://localhost:${PORT}/api/stats`);
  console.log(`=======================================================`);
});
