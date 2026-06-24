import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ShieldCheck, Activity, BarChart3, Lock, FlaskConical, AlertTriangle,
  CheckCircle2, Clock3, User, LogOut, Zap, Globe2, Search, PlayCircle,
  Filter, Trophy, KeyRound, Smartphone, History, Settings, Bell, BookOpen,
  Target, Server, Eye, ChevronRight, Mail, UserPlus, ArrowLeft, ShieldAlert
} from 'lucide-react';
import './style.css';

const labs = [
  { name: 'Phishing Investigation', level: 'Beginner', progress: 82, status: 'Active', time: '35 min', category: 'Email Security' },
  { name: 'SQL Injection Defense', level: 'Intermediate', progress: 56, status: 'In Progress', time: '50 min', category: 'Web Security' },
  { name: 'Malware Traffic Analysis', level: 'Advanced', progress: 34, status: 'Queued', time: '70 min', category: 'Threat Hunting' },
  { name: 'Linux Privilege Escalation', level: 'Advanced', progress: 18, status: 'Not Started', time: '65 min', category: 'System Security' },
  { name: 'SOC Alert Triage', level: 'Intermediate', progress: 0, status: 'Not Started', time: '45 min', category: 'Incident Response' },
  { name: 'Cloud IAM Misconfiguration', level: 'Advanced', progress: 12, status: 'Active', time: '60 min', category: 'Cloud Security' }
];

const threats = [
  { label: 'Phishing', value: 68 },
  { label: 'Malware', value: 44 },
  { label: 'Brute Force', value: 31 },
  { label: 'Data Leak', value: 22 }
];

const activity = [
  ['Completed', 'Phishing Investigation', 'Today, 10:20 AM'],
  ['Started', 'SQL Injection Defense', 'Yesterday, 7:45 PM'],
  ['MFA', 'New device verified', 'Yesterday, 6:10 PM'],
  ['Score', 'Security score improved to 86%', 'Monday, 2:30 PM']
];

function Login({ onLogin }) {
  const [mfaVisible, setMfaVisible] = useState(false);
  const [mode, setMode] = useState('login');

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <div className="logo-chip"><ShieldCheck size={22} /> CyberLab</div>
        <h1>Interactive cybersecurity labs, tracked in one clean dashboard.</h1>
        <p>Guided exercises, MFA-ready authentication, real-time lab state, API-ready data layers, and polished threat visualizations.</p>
        <div className="hero-grid">
          <div><Zap /> Live Lab Status</div>
          <div><BarChart3 /> Progress Metrics</div>
          <div><Lock /> MFA Ready</div>
        </div>
      </section>

      <section className="auth-card glass">
        <div className="auth-switch">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
          <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
        </div>
        <div className="card-title">
          {mode === 'login' ? <ShieldCheck /> : <UserPlus />}
          <div>
            <h2>{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>
            <p>{mode === 'login' ? 'Sign in to continue your lab session.' : 'Start your secure learning workspace.'}</p>
          </div>
        </div>
        {mode === 'register' && <><label>Full name</label><input placeholder="Security Learner" /></>}
        <label>Email address</label>
        <input type="email" placeholder="student@company.com" />
        <label>Password</label>
        <input type="password" placeholder="••••••••••" />
        {mfaVisible && <div className="mfa-box"><label>MFA Code</label><input placeholder="6-digit code" maxLength="6" /></div>}
        <button className="primary-btn" onClick={() => (mfaVisible ? onLogin() : setMfaVisible(true))}>{mfaVisible ? 'Verify & Enter Dashboard' : mode === 'login' ? 'Continue with Email' : 'Create Secure Account'}</button>
        <button className="google-btn" onClick={onLogin}><Globe2 size={18} /> Continue with Google</button>
        <button className="link-btn" onClick={() => setMfaVisible(!mfaVisible)}>{mfaVisible ? 'Hide MFA step' : 'Preview MFA verification'}</button>
        <p className="security-note">Ready for protected routes, token storage strategy, Swagger API integration, MFA, and Google OAuth wiring.</p>
      </section>
    </main>
  );
}

function Layout({ onLogout }) {
  const [page, setPage] = useState('Overview');
  const nav = [
    ['Overview', Activity], ['Labs', FlaskConical], ['Analytics', BarChart3], ['Security', Lock], ['Profile', User], ['Settings', Settings]
  ];
  return (
    <main className="app-shell">
      <aside className="sidebar glass">
        <div className="brand"><ShieldCheck /> CyberLab</div>
        <nav>{nav.map(([name, Icon]) => <button key={name} onClick={() => setPage(name)} className={page === name ? 'active' : ''}><Icon /> {name}</button>)}</nav>
        <button className="logout" onClick={onLogout}><LogOut size={17} /> Logout</button>
      </aside>
      <section className="content">
        <Topbar page={page} />
        {page === 'Overview' && <Overview setPage={setPage} />}
        {page === 'Labs' && <Labs />}
        {page === 'Analytics' && <Analytics />}
        {page === 'Security' && <Security />}
        {page === 'Profile' && <Profile />}
        {page === 'Settings' && <SettingsPage />}
      </section>
    </main>
  );
}

function Topbar({ page }) {
  return <header className="topbar"><div><p className="eyebrow">Cybersecurity Training Platform</p><h1>{page === 'Overview' ? 'Interactive Lab Dashboard' : page}</h1></div><div className="top-actions"><button><Bell size={17}/></button><div className="profile-pill"><User size={18} /> Security Learner</div></div></header>;
}

function Overview({ setPage }) {
  return <>
    <section className="stats-grid"><Stat icon={<CheckCircle2 />} title="Completed Labs" value="12" detail="+3 this week" /><Stat icon={<Clock3 />} title="Active Labs" value="4" detail="2 need attention" /><Stat icon={<ShieldCheck />} title="Security Score" value="86%" detail="Strong progress" /><Stat icon={<AlertTriangle />} title="Open Alerts" value="7" detail="Lab simulations" /></section>
    <section className="main-grid"><ProgressPanel /><ThreatPanel /></section>
    <section className="panel glass labs-panel"><div className="section-head"><div><p className="eyebrow">Lab Data</p><h2>Active Lab Status</h2></div><button className="secondary-btn" onClick={() => setPage('Labs')}>View All Labs <ChevronRight size={15}/></button></div><LabTable /></section>
  </>;
}

function ProgressPanel(){return <div className="panel glass"><div className="section-head"><div><p className="eyebrow">User Metrics</p><h2>Progress Tracking</h2></div><span className="badge">REST API Ready</span></div><div className="progress-ring"><div className="ring">74%</div><p>Overall completion across assigned cybersecurity exercises.</p></div><div className="mini-bars"><Bar label="Network Security" value={78}/><Bar label="Web Exploitation" value={64}/><Bar label="Incident Response" value={52}/></div></div>}
function ThreatPanel(){return <div className="panel glass"><div className="section-head"><div><p className="eyebrow">Threat Insights</p><h2>Basic Threat Visualizations</h2></div></div><div className="threat-list">{threats.map((item)=><Threat key={item.label}{...item}/>)}</div></div>}

function Labs(){return <><section className="toolbar glass"><div><Search size={18}/><input placeholder="Search labs, category, difficulty..." /></div><button><Filter size={16}/> Filter</button></section><section className="lab-grid">{labs.map(lab=><div className="lab-card glass" key={lab.name}><div className="lab-icon"><FlaskConical/></div><span className="badge">{lab.level}</span><h3>{lab.name}</h3><p>{lab.category} • {lab.time}</p><Bar label="Progress" value={lab.progress}/><div className="lab-actions"><span className={`status ${lab.status.replaceAll(' ','-').toLowerCase()}`}>{lab.status}</span><button className="primary-small"><PlayCircle size={16}/> Start</button></div></div>)}</section></>}
function Analytics(){return <><section className="main-grid"><ProgressPanel/><div className="panel glass"><p className="eyebrow">Performance</p><h2>Weekly Completion</h2><div className="vertical-chart">{[40,62,54,80,67,90,76].map((v,i)=><div key={i}><span style={{height:`${v}%`}}/><b>{['M','T','W','T','F','S','S'][i]}</b></div>)}</div></div></section><section className="panel glass"><div className="section-head"><div><p className="eyebrow">History</p><h2>Recent Activity</h2></div></div><ActivityList/></section></>}
function Security(){return <><section className="security-grid"><SecurityCard icon={<KeyRound/>} title="Password Security" desc="Strong password policy ready for backend validation." status="Healthy"/><SecurityCard icon={<Smartphone/>} title="MFA Authentication" desc="Email/password flow includes MFA verification screen." status="Enabled"/><SecurityCard icon={<Globe2/>} title="Google OAuth" desc="OAuth button placeholder ready for provider connection." status="Ready"/><SecurityCard icon={<History/>} title="Login Activity" desc="Track devices, timestamps, and suspicious sessions." status="Monitored"/></section><section className="panel glass"><p className="eyebrow">Security Events</p><h2>Login Activity</h2><ActivityList/></section></>}
function Profile(){return <section className="profile-grid"><div className="panel glass profile-card"><div className="avatar"><User size={44}/></div><h2>Security Learner</h2><p>student@company.com</p><span className="badge">Cybersecurity Trainee</span></div><div className="panel glass"><p className="eyebrow">Achievements</p><h2>Certificates & Badges</h2><div className="achievement-list"><div><Trophy/> Web Defense Badge</div><div><Target/> SOC Triage Badge</div><div><BookOpen/> 12 Labs Completed</div></div></div></section>}
function SettingsPage(){return <section className="panel glass settings-list"><p className="eyebrow">App Settings</p><h2>Platform Preferences</h2>{['Dark mode interface','API sync notifications','Show active lab reminders','Enable threat visualization widgets'].map((x,i)=><label key={x} className="toggle-row"><span>{x}</span><input type="checkbox" defaultChecked={i!==2}/></label>)}</section>}
function ActivityList(){return <div className="activity-list">{activity.map(([type,text,time])=><div key={text}><span>{type}</span><strong>{text}</strong><small>{time}</small></div>)}</div>}
function LabTable(){return <div className="table">{labs.slice(0,4).map((lab)=><div className="table-row" key={lab.name}><div><strong>{lab.name}</strong><span>{lab.level}</span></div><div className="row-progress"><span style={{width:`${lab.progress}%`}}/></div><span className={`status ${lab.status.replaceAll(' ','-').toLowerCase()}`}>{lab.status}</span></div>)}</div>}
function SecurityCard({icon,title,desc,status}){return <div className="security-card glass"><div className="stat-icon">{icon}</div><h3>{title}</h3><p>{desc}</p><span className="badge">{status}</span></div>}
function Stat({ icon, title, value, detail }) {return <div className="stat-card glass"><div className="stat-icon">{icon}</div><p>{title}</p><h3>{value}</h3><span>{detail}</span></div>}
function Bar({ label, value }) {return <div className="bar-item"><div><span>{label}</span><b>{value}%</b></div><div className="bar-track"><span style={{width:`${value}%`}}/></div></div>}
function Threat({ label, value }) {return <div className="threat-item"><div><span>{label}</span><b>{value}</b></div><div className="threat-track"><span style={{width:`${value}%`}}/></div></div>}

function App() {const [loggedIn,setLoggedIn]=useState(false);return loggedIn ? <Layout onLogout={()=>setLoggedIn(false)} /> : <Login onLogin={()=>setLoggedIn(true)} />}
createRoot(document.getElementById('root')).render(<App />);
