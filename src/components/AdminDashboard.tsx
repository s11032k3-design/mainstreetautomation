import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, FileText, Settings, Trash2, PlusCircle, Edit3, User, Mail, Phone, 
  ArrowLeft, Calendar, Save, CheckCircle2, AlertCircle, RefreshCw, X, Shield, Plus, 
  Layers, MapPin, Eye, Cpu, HelpCircle, PhoneCall, Send, ToggleLeft, ToggleRight, MessageSquare, Terminal, EyeOff, Layout, Loader2
} from 'lucide-react';
import { BlogPost, WorkflowService, LeadSubmission, WorkflowProject, CompanyContactInfo, AdminPresence, ChatMessage } from '../types';
import { 
  dbSaveContactInfo, 
  dbSaveBlog, 
  dbDeleteBlog, 
  dbSaveProject, 
  dbDeleteProject, 
  dbFetchChats, 
  dbSendChatMessage, 
  dbClearChats, 
  dbSaveAdminPresence, 
  SUPABASE_SCHEMA_SQL, 
  isSupabaseConfigured 
} from '../lib/supabase';

interface AdminDashboardProps {
  blogs: BlogPost[];
  setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  services: WorkflowService[];
  setServices: React.Dispatch<React.SetStateAction<WorkflowService[]>>;
  leads: LeadSubmission[];
  setLeads: React.Dispatch<React.SetStateAction<LeadSubmission[]>>;
  projectsList: WorkflowProject[];
  setProjectsList: React.Dispatch<React.SetStateAction<WorkflowProject[]>>;
  contactInfo: CompanyContactInfo;
  setContactInfo: React.Dispatch<React.SetStateAction<CompanyContactInfo>>;
  adminPresence: AdminPresence;
  setAdminPresence: React.Dispatch<React.SetStateAction<AdminPresence>>;
  onGoHome: () => void;
  onLogout: () => void;
}

export default function AdminDashboard({
  blogs,
  setBlogs,
  services,
  setServices,
  leads,
  setLeads,
  projectsList,
  setProjectsList,
  contactInfo,
  setContactInfo,
  adminPresence,
  setAdminPresence,
  onGoHome,
  onLogout
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'leads' | 'projects' | 'services' | 'blogs' | 'settings' | 'chatbot'>('leads');
  
  // Custom Chatbot inbox states for Admin Console
  const [chats, setChats] = useState<ChatMessage[]>([]);
  const [replyText, setReplyText] = useState('');
  const [sqlVisible, setSqlVisible] = useState(false);
  const chatsEndRef = useRef<HTMLDivElement>(null);

  // Sync / poll Chat messages live
  useEffect(() => {
    async function loadChats() {
      const chatLogs = await dbFetchChats();
      setChats(chatLogs);
    }
    loadChats();

    const interval = setInterval(async () => {
      const chatLogs = await dbFetchChats();
      setChats(chatLogs);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeTab]);

  // Handle scrolling of chat
  useEffect(() => {
    chatsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chats]);

  const handleSendAdminReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const replyMsg: ChatMessage = {
      id: 'msg-admin-' + Date.now(),
      sender: 'admin',
      text: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChats(prev => [...prev, replyMsg]);
    setReplyText('');
    await dbSendChatMessage(replyMsg);
    showAlert("Admin message delivered into live chatbot thread!");
  };

  const handleClearChatHistory = async () => {
    if (window.confirm("Permanently erase live client chat threads? (Resets to default greeting)")) {
      await dbClearChats();
      const chatLogs = await dbFetchChats();
      setChats(chatLogs);
      showAlert("Chat threads formatted successfully.");
    }
  };

  const toggleAdminPresence = async () => {
    const nextStatus = adminPresence.status === 'available' ? 'away' : 'available';
    setAdminPresence({ status: nextStatus });
    await dbSaveAdminPresence(nextStatus);
    showAlert(`Status changed. You are now shown as: ${nextStatus.toUpperCase()}`);
  };

  
  // Status Alerts
  const [alertMsg, setAlertMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showAlert = (text: string, type: 'success' | 'error' = 'success') => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg(null), 4000);
  };

  // --- AGENCY CONTACT SETTINGS STATE ---
  const [settingsForm, setSettingsForm] = useState<CompanyContactInfo>({ ...contactInfo });

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactInfo(settingsForm);
    await dbSaveContactInfo(settingsForm);
    showAlert("Mainstreet platform contact details updated globally!");
  };

  // --- WORKFLOW PROJECTS EDITING STATE ---
  const [editingProject, setEditingProject] = useState<WorkflowProject | null>(null);
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [projectForm, setProjectForm] = useState<Partial<WorkflowProject>>({});

  const handleStartCreateProject = () => {
    setIsCreatingProject(true);
    setEditingProject(null);
    setProjectForm({
      id: 'project-' + Date.now(),
      title: '',
      description: '',
      platform: 'n8n',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600',
      complexity: 'Medium',
      trigger: 'Missed storefront phone call logged',
      actions: ['Fetch CRM matching history info', 'Prompt custom AI greeting text', 'Transmit secure checkout or booking link'],
      savingHours: 'Saves 10 hrs/week'
    });
  };

  const handleStartEditProject = (proj: WorkflowProject) => {
    setEditingProject(proj);
    setIsCreatingProject(false);
    setProjectForm(proj);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.description || !projectForm.trigger) {
      showAlert("Workflow Title, trigger and explanation are required fields.", "error");
      return;
    }

    const finalProject = {
      ...projectForm,
      actions: projectForm.actions?.filter(a => a.trim().length > 0) || []
    } as WorkflowProject;

    if (isCreatingProject) {
      setProjectsList(prev => [finalProject, ...prev]);
      setIsCreatingProject(false);
      showAlert("New n8n automation project published successfully!");
    } else {
      setProjectsList(prev => prev.map(p => p.id === finalProject.id ? finalProject : p));
      setEditingProject(null);
      showAlert("Changes to n8n workflow saved!");
    }
    setProjectForm({});
    await dbSaveProject(finalProject, isCreatingProject);
  };

  const handleDeleteProject = async (id: string) => {
    if (window.confirm("Delete this n8n automation project?")) {
      setProjectsList(prev => prev.filter(p => p.id !== id));
      await dbDeleteProject(id);
      showAlert("Workflow project deleted.", "success");
    }
  };

  const handleProjectActionChange = (index: number, val: string) => {
    const updated = [...(projectForm.actions || [])];
    updated[index] = val;
    setProjectForm(prev => ({ ...prev, actions: updated }));
  };

  const handleAddProjectAction = () => {
    setProjectForm(prev => ({ ...prev, actions: [...(prev.actions || []), ''] }));
  };

  const handleRemoveProjectAction = (idx: number) => {
    setProjectForm(prev => ({ ...prev, actions: (prev.actions || []).filter((_, i) => i !== idx) }));
  };

  // --- LEAD / INBOUND CONTACT MANAGEMENT ---
  const handleLeadStatusChange = (leadId: string, status: 'New' | 'Contacted' | 'Archived') => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status } : l));
    showAlert(`Lead status updated to ${status}`);
    // Async call to write status directly to Supabase
    import('../lib/supabase').then(m => m.dbUpdateLeadStatus(leadId, status));
  };

  const handleDeleteLead = (leadId: string) => {
    if (window.confirm("Are you sure you want to permanently delete this lead?")) {
      setLeads(prev => prev.filter(l => l.id !== leadId));
      showAlert("Lead removed from database", "success");
      // Async call to remove from Supabase
      import('../lib/supabase').then(m => m.dbDeleteLead(leadId));
    }
  };

  // --- BLOG EDITING STATE ---
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [isCreatingBlog, setIsCreatingBlog] = useState(false);
  const [blogForm, setBlogForm] = useState<Partial<BlogPost>>({});

  const handleStartEditBlog = (blog: BlogPost) => {
    setEditingBlog(blog);
    setIsCreatingBlog(false);
    setBlogForm(blog);
  };

  const handleStartCreateBlog = () => {
    setIsCreatingBlog(true);
    setEditingBlog(null);
    setBlogForm({
      id: String(Date.now()),
      slug: '',
      title: '',
      excerpt: '',
      content: '',
      readTime: '3 min read',
      category: 'Lead Automation',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600',
      author: 'Admin Manager',
      authorRole: 'Chief Automation Architect'
    });
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.slug || !blogForm.content) {
      showAlert("Title, Slug, and Content are strictly required.", "error");
      return;
    }

    const cleanSlug = blogForm.slug.trim().toLowerCase().replace(/\s+/g, '-');
    const finalForm = { ...blogForm, slug: cleanSlug } as BlogPost;

    if (isCreatingBlog) {
      setBlogs(prev => [finalForm, ...prev]);
      setIsCreatingBlog(false);
      showAlert("New blog post published successfully!");
    } else {
      setBlogs(prev => prev.map(b => b.id === finalForm.id ? finalForm : b));
      setEditingBlog(null);
      showAlert("Blog post revisions saved!");
    }
    setBlogForm({});
    await dbSaveBlog(finalForm, isCreatingBlog);
  };

  const handleDeleteBlog = async (blogId: string) => {
    if (window.confirm("Are you sure you want to delete this blog post? This action is permanent.")) {
      setBlogs(prev => prev.filter(b => b.id !== blogId));
      await dbDeleteBlog(blogId);
      showAlert("Blog post removed successfully", "success");
    }
  };

  // --- SERVICE EDITING STATE ---
  const [editingService, setEditingService] = useState<WorkflowService | null>(null);
  const [serviceForm, setServiceForm] = useState<Partial<WorkflowService>>({});

  const handleStartEditService = (service: WorkflowService) => {
    setEditingService(service);
    setServiceForm(service);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.title || !serviceForm.subtitle || !serviceForm.impactScore) {
      showAlert("Title, Subtitle, and Impact Score are strictly required.", "error");
      return;
    }

    setServices(prev => prev.map(s => s.id === serviceForm.id ? (serviceForm as WorkflowService) : s));
    setEditingService(null);
    setServiceForm({});
    showAlert("Service configurations updated successfully!");
  };

  const handleFeatureLineChange = (index: number, val: string) => {
    const updatedFeatures = [...(serviceForm.features || [])];
    updatedFeatures[index] = val;
    setServiceForm(prev => ({ ...prev, features: updatedFeatures }));
  };

  const handleAddFeatureLine = () => {
    setServiceForm(prev => ({ ...prev, features: [...(prev.features || []), ''] }));
  };

  const handleRemoveFeatureLine = (index: number) => {
    setServiceForm(prev => ({ ...prev, features: (prev.features || []).filter((_, i) => i !== index) }));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      
      {/* Admin Control Bar & Title */}
      <div className="bg-[#1A365D] text-white py-6 px-4 sm:px-6 lg:px-8 border-b border-blue-900 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-505 bg-blue-500 rounded-lg flex items-center justify-center text-white">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] bg-[#3182CE] px-2 py-0.5 rounded text-white tracking-widest font-bold uppercase">MainStreet Console</span>
                <span className="text-xs text-blue-200">Agency Administration Verified</span>
              </div>
              <h1 className="text-xl font-bold font-sans tracking-tight">Enterprise Operations Center</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button 
              onClick={onGoHome}
              className="px-4 py-2 bg-white/10 hover:bg-white/15 border border-white/20 text-xs text-white rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to Landing
            </button>
            <button 
              onClick={onLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-xs text-white rounded-lg font-bold transition-all cursor-pointer"
            >
              Sign Out Securely
            </button>
          </div>
        </div>
      </div>

      {/* Main Admin layout block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Alerts Display */}
        <AnimatePresence>
          {alertMsg && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`mb-6 p-4 rounded-xl flex items-center gap-3 shadow-md ${
                alertMsg.type === 'success' ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' : 'bg-red-50 border border-red-200 text-red-800'
              }`}
            >
              {alertMsg.type === 'success' ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <AlertCircle className="h-5 w-5 text-red-600" />}
              <span className="text-xs sm:text-sm font-medium">{alertMsg.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Analytical Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
          
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">Inbound Contacts / Audit Leads</span>
              <p className="text-3xl font-bold text-slate-900 mt-1">{leads.length}</p>
            </div>
            <div className="p-3 bg-blue-50 text-[#3182CE] rounded-lg">
              <PhoneCall className="h-6 w-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-slate-455 uppercase tracking-wider block">n8n Workflow Blueprints</span>
              <p className="text-3xl font-bold text-slate-900 mt-1">{projectsList.length}</p>
            </div>
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
              <Cpu className="h-6 w-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">Active Services Configs</span>
              <p className="text-3xl font-bold text-slate-900 mt-1">{services.length}</p>
            </div>
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
              <Settings className="h-6 w-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">Articles Published</span>
              <p className="text-3xl font-bold text-slate-900 mt-1">{blogs.length}</p>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-lg">
              <FileText className="h-6 w-6" />
            </div>
          </div>

        </div>

        {/* CEO Live Availability & Telemetry Bridge Status Controller */}
        <div className="mb-8 p-5 bg-[#1F2937] text-white rounded-xl shadow-md border border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3.5">
            <div className={`p-3 rounded-lg flex items-center justify-center ${adminPresence.status === 'available' ? 'bg-emerald-500/10 text-emerald-450 text-emerald-400' : 'bg-amber-500/10 text-amber-450 text-amber-400 animate-pulse'}`}>
              <Bot className="h-5.5 w-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-mono tracking-wider font-bold bg-[#3182CE]/10 text-blue-400 px-1.5 py-0.5 rounded">Operator Presence Relay</span>
                <span className={`text-[9px] font-mono font-bold uppercase ${adminPresence.status === 'available' ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {adminPresence.status === 'available' ? 'ONLINE' : 'AWAY'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 font-medium font-sans">
                When you signal <strong>Away</strong>, the chatbot will immediately inform main-page visitors and auto-suggest they leave their details.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-slate-400 font-sans">Live Status:</span>
            <button
              onClick={toggleAdminPresence}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border-none outline-none flex items-center gap-1.5 ${
                adminPresence.status === 'available' 
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-990 font-sans' 
                  : 'bg-amber-500 hover:bg-amber-600 text-white font-sans'
              }`}
            >
              {adminPresence.status === 'available' ? (
                <>
                  <ToggleRight className="h-4 w-4" /> Switch to AWAY
                </>
              ) : (
                <>
                  <ToggleLeft className="h-4 w-4" /> Switch to AVAILABLE
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dynamic Nav Tabs */}
        <div className="flex overflow-x-auto border-b border-slate-200 gap-2 mb-8">
          <button
            onClick={() => { setActiveTab('leads'); setEditingBlog(null); setIsCreatingBlog(false); setEditingService(null); setEditingProject(null); setIsCreatingProject(false); }}
            className={`px-5 py-3.5 font-sans font-bold text-xs uppercase tracking-wider border-b-2 whitespace-nowrap cursor-pointer transition-all ${activeTab === 'leads' ? 'border-[#3182CE] text-[#3182CE]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            Inbound Contacts ({leads.filter(l => l.status === 'New').length} new)
          </button>
          
          <button
            onClick={() => { setActiveTab('projects'); setEditingBlog(null); setIsCreatingBlog(false); setEditingService(null); setEditingProject(null); setIsCreatingProject(false); }}
            className={`px-5 py-3.5 font-sans font-bold text-xs uppercase tracking-wider border-b-2 whitespace-nowrap cursor-pointer transition-all ${activeTab === 'projects' ? 'border-[#3182CE] text-[#3182CE]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            n8n Workflows ({projectsList.length})
          </button>

          <button
            onClick={() => { setActiveTab('settings'); setEditingBlog(null); setIsCreatingBlog(false); setEditingService(null); setEditingProject(null); setIsCreatingProject(false); }}
            className={`px-5 py-3.5 font-sans font-bold text-xs uppercase tracking-wider border-b-2 whitespace-nowrap cursor-pointer transition-all ${activeTab === 'settings' ? 'border-[#3182CE] text-[#3182CE]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            Agency Contact Info
          </button>

          <button
            onClick={() => { setActiveTab('services'); setEditingBlog(null); setIsCreatingBlog(false); setEditingService(null); setEditingProject(null); setIsCreatingProject(false); }}
            className={`px-5 py-3.5 font-sans font-bold text-xs uppercase tracking-wider border-b-2 whitespace-nowrap cursor-pointer transition-all ${activeTab === 'services' ? 'border-[#3182CE] text-[#3182CE]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            Services Configure
          </button>

          <button
            onClick={() => { setActiveTab('blogs'); setEditingBlog(null); setIsCreatingBlog(false); setEditingService(null); setEditingProject(null); setIsCreatingProject(false); }}
            className={`px-5 py-3.5 font-sans font-bold text-xs uppercase tracking-wider border-b-2 whitespace-nowrap cursor-pointer transition-all ${activeTab === 'blogs' ? 'border-[#3182CE] text-[#3182CE]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            Insights Blogs
          </button>

          <button
            onClick={() => { setActiveTab('chatbot'); setEditingBlog(null); setIsCreatingBlog(false); setEditingService(null); setEditingProject(null); setIsCreatingProject(false); }}
            className={`px-5 py-3.5 font-sans font-bold text-xs uppercase tracking-wider border-b-2 whitespace-nowrap cursor-pointer transition-all ${activeTab === 'chatbot' ? 'border-[#3182CE] text-[#3182CE]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            💬 Live Chatbot Messages ({chats.length})
          </button>
        </div>

        <AnimatePresence mode="wait">
        {/* --- LEADS / MAIN PAGE CONTACT SUBMISSIONS --- */}
        {activeTab === 'leads' && (
          <motion.div 
            key="leads"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden" 
            id="workspace-leads"
          >
            <div className="p-5 border-b border-slate-100 flex justify-between items-center flex-wrap gap-4 bg-slate-50/50">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Main Page Inbound Contacts & Audits</h3>
                <p className="text-xs text-slate-500 mt-0.5">Every time an aspiring storefront clicks "Book Free Audit" on the main page, their submission registers here instantly.</p>
              </div>
              <button 
                onClick={() => showAlert("System Logs Synchronized. Active listeners checking...")}
                className="text-xs text-[#3182CE] hover:underline font-bold flex items-center gap-1 cursor-pointer bg-transparent border-0"
              >
                <RefreshCw className="h-3 w-3 animate-spin text-blue-500" /> Refresh Stream
              </button>
            </div>

            {leads.length === 0 ? (
              <div className="p-16 text-center text-slate-400">
                <Bot className="h-10 w-10 text-slate-300 mx-auto mb-3 animate-bounce" />
                <h4 className="font-bold text-slate-600">No contacts received yet.</h4>
                <p className="text-xs text-slate-500 mt-1">Simulate a submission on the homepage contact section to see it populate here!</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border-collapse">
                  <thead>
                    <tr className="border-b border-slate-150 uppercase text-slate-400 font-bold bg-slate-50/80">
                      <th className="p-4">Business & Owner Contact</th>
                      <th className="p-4">Client Communications</th>
                      <th className="p-4">Inbound Message / Painpoint Obstacle</th>
                      <th className="p-4">Submission Date</th>
                      <th className="p-4">Pipeline Action & Disposal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead.id} className="border-b border-slate-100 hover:bg-slate-50/20 transition-colors">
                        <td className="p-4">
                          <p className="font-bold text-slate-900 text-sm">{lead.fullName}</p>
                          <p className="text-[10px] text-blue-600 font-mono font-bold mt-0.5 uppercase tracking-wide">{lead.businessName}</p>
                        </td>
                        <td className="p-4 font-mono text-slate-650">
                          <p className="flex items-center gap-1.5"><Phone className="h-3 w-3 text-[#3182CE]" /> {lead.phoneNumber}</p>
                          <p className="flex items-center gap-1.5 mt-1"><Mail className="h-3 w-3 text-purple-500" /> {lead.email}</p>
                        </td>
                        <td className="p-4 text-slate-600 max-w-sm pr-6 leading-relaxed bg-amber-50/15 italic border-l border-amber-200">
                          "{lead.biggestPainPoint || 'Not specified'}"
                        </td>
                        <td className="p-4 text-slate-500 font-mono text-[10px]">
                          {lead.submittedAt}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <select
                              value={lead.status}
                              onChange={(e) => handleLeadStatusChange(lead.id, e.target.value as any)}
                              className={`py-1 px-2.5 rounded text-[10px] font-bold border outline-none leading-none block ${
                                lead.status === 'New' ? 'bg-blue-50 text-[#3182CE] border-blue-200' :
                                lead.status === 'Contacted' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                                'bg-slate-100 text-slate-500 border-slate-200'
                              }`}
                            >
                              <option value="New">Uncontacted / New</option>
                              <option value="Contacted">Conducted Audit</option>
                              <option value="Archived">Archive</option>
                            </select>
                            
                            <button
                              onClick={() => handleDeleteLead(lead.id)}
                              className="p-1.5 text-slate-400 hover:text-red-500 rounded hover:bg-red-50 transition-colors cursor-pointer"
                              title="Delete Lead"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        )}

        {/* --- n8n WORKFLOW PROJECTS CONFIGURATOR --- */}
        {activeTab === 'projects' && (
          <motion.div 
            key="projects"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8" 
            id="workspace-projects"
          >
            
            {/* Left side list of current n8n projects (Cols 4) */}
            <div className={`${(editingProject || isCreatingProject) ? 'lg:col-span-4' : 'lg:col-span-12'} bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden`}>
              <div className="p-5 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Published n8n Workflows</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Control visual node flows, complexity labels, and hour yields on the main page.</p>
                </div>
                
                <button
                  onClick={handleStartCreateProject}
                  className="px-3.5 py-1.5 bg-[#3182CE] hover:bg-blue-600 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Plus className="h-4 w-4" /> Add Workflow
                </button>
              </div>

              <div className="divide-y divide-slate-150">
                {projectsList.map((proj) => (
                  <div key={proj.id} className="p-4 flex justify-between items-start hover:bg-slate-50/30 transition-colors gap-3">
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[9px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded tracking-wide uppercase">
                          {proj.platform} node
                        </span>
                        <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded uppercase font-mono">
                          {proj.savingHours}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-xs sm:text-sm mt-1.5 truncate" title={proj.title}>{proj.title}</h4>
                      <p className="text-[10px] text-slate-500 truncate mt-0.5">{proj.trigger}</p>
                    </div>

                    <div className="flex gap-1 shrink-0">
                      <button
                        onClick={() => handleStartEditProject(proj)}
                        className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-all cursor-pointer"
                        title="Edit spec details"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-all cursor-pointer"
                        title="Delete project"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side form editor pane (Cols 8) */}
            {(editingProject || isCreatingProject) && (
              <div className="lg:col-span-8">
                <form onSubmit={handleSaveProject} className="bg-white border border-slate-200 rounded-xl shadow-md p-6 sm:p-8 relative">
                  
                  <button 
                    type="button" 
                    onClick={() => { setEditingProject(null); setIsCreatingProject(false); setProjectForm({}); }}
                    className="absolute right-4 top-4 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-150 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <h3 className="font-bold text-slate-900 text-base mb-6 pb-2.5 border-b border-slate-150 flex items-center gap-2">
                    <Cpu className="h-5 w-5 text-indigo-500" /> 
                    {isCreatingProject ? 'Publish Brand-New n8n Blueprint' : `Configure: ${editingProject?.title.substring(0, 30)}...`}
                  </h3>

                  <div className="flex flex-col gap-1.5 mb-4">
                    <label className="text-xs font-bold text-slate-700">Workflow Title Badge</label>
                    <input 
                      type="text" 
                      value={projectForm.title || ''} 
                      onChange={(e) => setProjectForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g. n8n Yelp Auto-Response Catching Loop"
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-3 px-3.5 text-xs text-slate-800 outline-none focus:border-blue-400 font-sans font-medium"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Automation Platform</label>
                      <select
                        value={projectForm.platform || 'n8n'}
                        onChange={(e) => setProjectForm(prev => ({ ...prev, platform: e.target.value as any }))}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-blue-400 font-sans font-medium"
                      >
                        <option value="n8n">n8n (Highly Recommended)</option>
                        <option value="Make">Make.com</option>
                        <option value="Zapier">Zapier</option>
                        <option value="Other">Custom Code Node(Other)</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Node Complexity Rating</label>
                      <select
                        value={projectForm.complexity || 'Medium'}
                        onChange={(e) => setProjectForm(prev => ({ ...prev, complexity: e.target.value as any }))}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-blue-400 font-sans font-medium"
                      >
                        <option value="Beginner">Beginner / Low-Code</option>
                        <option value="Medium">Medium / AI Guided</option>
                        <option value="Advanced">Advanced / Custom API Loop</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Efficiency Yield (Badge)</label>
                      <input 
                        type="text" 
                        value={projectForm.savingHours || ''} 
                        onChange={(e) => setProjectForm(prev => ({ ...prev, savingHours: e.target.value }))}
                        placeholder="e.g. Saves 15 hrs / month"
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-blue-400 font-sans font-medium"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 mb-4">
                    <label className="text-xs font-bold text-slate-700">Automation Trigger event (Node 1)</label>
                    <input 
                      type="text" 
                      value={projectForm.trigger || ''} 
                      onChange={(e) => setProjectForm(prev => ({ ...prev, trigger: e.target.value }))}
                      placeholder="e.g. Missed storefront phone call on Twilio webhook"
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-850 outline-none focus:border-blue-400 font-sans font-medium"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 mb-4">
                    <label className="text-xs font-bold text-slate-700">Brief Descriptive Narrative Summary</label>
                    <textarea 
                      rows={3}
                      value={projectForm.description || ''} 
                      onChange={(e) => setProjectForm(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Write a simple business pitch of what this n8n automation achieves for the busy boutique owner..."
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-blue-400 font-sans font-medium"
                      required
                    />
                  </div>

                  {/* Sequential Action checklist editor */}
                  <div className="flex flex-col gap-2 border border-slate-100 rounded-xl p-4 bg-[#F8FAFC]/50 mb-6Shared">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-slate-700">Inherent Automation Node Actions (Checklist)</label>
                      <button 
                        type="button" 
                        onClick={handleAddProjectAction}
                        className="text-[10px] bg-indigo-50 border border-indigo-100 text-indigo-700 hover:bg-indigo-100 font-bold px-2 py-1 rounded flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" /> Add Step
                      </button>
                    </div>

                    <div className="space-y-2 mt-2">
                      {(projectForm.actions || []).map((actionVal, idx) => (
                        <div key={idx} className="flex gap-2 items-center">
                          <span className="font-mono text-[9px] text-slate-400 shrink-0 font-bold">Node #{idx + 1}</span>
                          <input 
                            type="text" 
                            value={actionVal}
                            onChange={(e) => handleProjectActionChange(idx, e.target.value)}
                            placeholder="e.g. Extract caller ID and send customized SMS template"
                            className="w-full bg-white border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-700 outline-none focus:border-blue-450"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveProjectAction(idx)}
                            className="p-1 text-slate-400 hover:text-red-500 rounded cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                      {(projectForm.actions || []).length === 0 && (
                        <span className="text-[10px] text-slate-450 block text-center py-2">No workflow action steps defined. Click above to add some.</span>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-6 border-t border-slate-100 mt-4">
                    <button 
                      type="button" 
                      onClick={() => { setEditingProject(null); setIsCreatingProject(false); setProjectForm({}); }}
                      className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      Discard
                    </button>
                    <button 
                      type="submit" 
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save className="h-4 w-4" /> Save Automation Setup
                    </button>
                  </div>

                </form>
              </div>
            )}
            
          </motion.div>
        )}

        {/* --- DYNAMIC AGENCY SETTINGS (Address, Email, Phone, Location) --- */}
        {activeTab === 'settings' && (
          <motion.div 
            key="settings"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="max-w-2xl mx-auto" 
            id="workspace-settings"
          >
            <form onSubmit={handleSaveSettings} className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-10">
              
              <div className="mb-6 pb-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-red-500" /> Platform Contact Details & Location Settings
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Update your contact information below. These coordinates apply instantly to your main page layout, footer, and lead panels dynamically.
                </p>
              </div>

              <div className="flex flex-col gap-4 font-sans">
                {/* Physical Address */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">Display Physical Mailing Address</label>
                  <input 
                    type="text" 
                    value={settingsForm.address} 
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, address: e.target.value }))}
                    placeholder="e.g. 100 Main St, Suite 500, Fort Worth, TX"
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-850 outline-none focus:border-blue-400 font-sans font-medium"
                    required
                  />
                </div>

                {/* Email Support Address */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">Business Inquiry Support Email Address</label>
                  <input 
                    type="email" 
                    value={settingsForm.email} 
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="e.g. hello@mainstreet.ai"
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-850 outline-none focus:border-blue-400 font-sans font-medium"
                    required
                  />
                </div>

                {/* City Location Identifier */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">Core Regional Coverage Location (City, State)</label>
                  <input 
                    type="text" 
                    value={settingsForm.location} 
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="e.g. Fort Worth, TX"
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-850 outline-none focus:border-blue-400 font-sans font-medium"
                    required
                  />
                </div>

                {/* Office SMS/Voice Support Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">A2P Verified Office Support Phone Number</label>
                  <input 
                    type="text" 
                    value={settingsForm.phone} 
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="e.g. +1 (555) 759-4402"
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-855 outline-none focus:border-blue-400 font-sans font-medium"
                    required
                  />
                </div>

                <div className="pt-6 border-t border-slate-100 flex justify-end">
                  <button 
                    type="submit" 
                    className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <Save className="h-4 w-4" /> Save Contact Settings
                  </button>
                </div>
              </div>

            </form>

            {/* Supabase PostgreSQL Tables Quick-Code setup accordian */}
            <div className="mt-8 bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8">
              <div className="flex justify-between items-center flex-wrap gap-4 cursor-pointer" onClick={() => setSqlVisible(!sqlVisible)}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                    <Terminal className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">🔑 Supabase PostgreSQL Schema Integration Setup</h4>
                    <p className="font-sans text-xs text-slate-500 mt-0.5">Click to reveal SQL code to copy-paste into the Supabase SQL Editor.</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold rounded-lg transition-all"
                >
                  {sqlVisible ? 'Hide Setup DDL' : 'Show Setup DDL'}
                </button>
              </div>

              {sqlVisible && (
                <div className="mt-5 space-y-4 font-sans animate-fadeIn">
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    To unlock automatic persistence for chatbot threads, inbound customer contacts, blog posts, and active n8n workflows, copy the SQL below and execute it in your <strong>Supabase SQL Editor</strong>:
                  </p>
                  <pre className="p-3 bg-slate-900 text-slate-200 rounded-lg text-[10px] font-mono leading-relaxed overflow-x-auto max-h-60 border border-slate-800 select-all whitespace-pre">
                    {SUPABASE_SCHEMA_SQL}
                  </pre>
                  <div className="p-3.5 bg-blue-50 rounded-lg text-blue-800 text-xs border border-blue-100 font-sans">
                    💡 <strong>Offline-First Framework Activated:</strong> If env secrets are absent, the platform maintains real-time sessions within local backup state seamlessly!
                  </div>
                </div>
              )}
            </div>

          </motion.div>
        )}

        {/* --- SERVICES DESK CONFIGS --- */}
        {activeTab === 'services' && (
          <motion.div 
            key="services"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8" 
            id="workspace-services"
          >
            
            <div className={`${editingService ? 'lg:col-span-4' : 'lg:col-span-12'} bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden`}>
              <div className="p-5 border-b border-slate-100 bg-slate-50">
                <h3 className="font-bold text-slate-900 text-sm">Services Configuration</h3>
                <p className="text-xs text-slate-500 mt-0.5">Customize description copy and scores displayed in the primary interactive widgets.</p>
              </div>

              <div className="divide-y divide-slate-100">
                {services.map((srv) => (
                  <div key={srv.id} className="p-5 flex justify-between items-start hover:bg-slate-50/40 transition-colors gap-4">
                    <div>
                      <span className="text-[9px] font-bold text-[#3182CE] bg-blue-50 px-2.5 py-0.5 rounded uppercase tracking-wider">{srv.impactScore}</span>
                      <h4 className="font-bold text-slate-900 mt-1.5">{srv.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-1 max-w-xl">{srv.subtitle}</p>
                    </div>
                    <button
                      onClick={() => handleStartEditService(srv)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-[#3182CE] hover:text-white text-[#1A365D] rounded-md text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Edit3 className="h-3 w-3" /> Edit Config
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {editingService && (
              <div className="lg:col-span-8">
                <form onSubmit={handleSaveService} className="bg-white border border-slate-200 rounded-xl shadow-md p-6 sm:p-8 relative">
                  <button 
                    type="button" 
                    onClick={() => { setEditingService(null); setServiceForm({}); }}
                    className="absolute right-4 top-4 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <h3 className="font-bold text-slate-900 text-base mb-6 pb-2.5 border-b border-slate-100 flex items-center gap-2">
                    <Settings className="h-5 w-5 text-[#3182CE]" /> Edit Service Tab: <span className="text-[#3182CE]">{editingService.tabLabel}</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Display Label Tab Name</label>
                      <input 
                        type="text" 
                        value={serviceForm.tabLabel || ''} 
                        onChange={(e) => setServiceForm(prev => ({ ...prev, tabLabel: e.target.value }))}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-blue-400 font-sans"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Full Service Title</label>
                      <input 
                        type="text" 
                        value={serviceForm.title || ''} 
                        onChange={(e) => setServiceForm(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-blue-400 font-sans"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Sub-headline / Tagline</label>
                      <input 
                        type="text" 
                        value={serviceForm.subtitle || ''} 
                        onChange={(e) => setServiceForm(prev => ({ ...prev, subtitle: e.target.value }))}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-blue-400 font-sans"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Impact Score Badge</label>
                      <input 
                        type="text" 
                        value={serviceForm.impactScore || ''} 
                        onChange={(e) => setServiceForm(prev => ({ ...prev, impactScore: e.target.value }))}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-blue-400 font-sans"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 mb-4">
                    <label className="text-xs font-bold text-slate-700">Description Blurb</label>
                    <textarea 
                      rows={3}
                      value={serviceForm.blurb || ''} 
                      onChange={(e) => setServiceForm(prev => ({ ...prev, blurb: e.target.value }))}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-800 outline-none focus:border-blue-400 font-sans"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Ideal For Industries</label>
                      <input 
                        type="text" 
                        value={(serviceForm.idealFor || []).join(', ')} 
                        onChange={(e) => setServiceForm(prev => ({ ...prev, idealFor: e.target.value.split(',').map(s=>s.trim()).filter(Boolean) }))}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs text-slate-850 outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                    <button 
                      type="button" 
                      onClick={() => { setEditingService(null); setServiceForm({}); }}
                      className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      Discard
                    </button>
                    <button 
                      type="submit" 
                      className="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save className="h-4 w-4" /> Save Service Outline
                    </button>
                  </div>
                </form>
              </div>
            )}

          </motion.div>
        )}

        {/* --- BLOG DETAILS WORKSPACE --- */}
        {activeTab === 'blogs' && (
          <motion.div 
            key="blogs"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8" 
            id="workspace-blogs"
          >
            
            <div className={`${(editingBlog || isCreatingBlog) ? 'lg:col-span-4' : 'lg:col-span-12'} bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden`}>
              <div className="p-5 border-b border-slate-100 bg-slate-50 flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Blog Article Archives</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Manage insights resource articles shown on landing platform.</p>
                </div>
                <button
                  onClick={handleStartCreateBlog}
                  className="px-3 py-1.5 bg-[#3182CE] hover:bg-blue-600 text-white rounded-md text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  <PlusCircle className="h-4 w-4" /> Add Article
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {blogs.map((b) => (
                  <div key={b.id} className="p-4 flex gap-3.5 hover:bg-slate-50/40 transition-colors justify-between items-center">
                    <div className="flex gap-3 items-center overflow-hidden">
                      <img 
                        src={b.imageUrl} 
                        alt={b.title} 
                        className="w-10 h-10 object-cover rounded-md shrink-0 border border-slate-200" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="overflow-hidden">
                        <span className="text-[9px] font-mono font-bold text-slate-400 bg-slate-100 px-1.5 opacity-90">{b.category}</span>
                        <h4 className="font-bold text-slate-800 text-xs truncate" title={b.title}>{b.title}</h4>
                      </div>
                    </div>
                    
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleStartEditBlog(b)}
                        className="p-1.5 text-[#3182CE] hover:bg-blue-50 rounded transition-all cursor-pointer font-bold"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteBlog(b.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-all cursor-pointer font-bold"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {(editingBlog || isCreatingBlog) && (
              <div className="lg:col-span-8">
                <form onSubmit={handleSaveBlog} className="bg-white border border-slate-200 rounded-xl shadow-md p-6 sm:p-8 relative">
                  <button 
                    type="button" 
                    onClick={() => { setEditingBlog(null); setIsCreatingBlog(false); setBlogForm({}); }}
                    className="absolute right-4 top-4 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <h3 className="font-bold text-slate-900 text-base mb-6 pb-2.5 border-b border-slate-100">
                    {isCreatingBlog ? 'Draft New Article' : 'Edit Article details'}
                  </h3>

                  <div className="flex flex-col gap-1.5 mb-4">
                    <label className="text-xs font-bold text-slate-700">Article Title</label>
                    <input 
                      type="text" 
                      value={blogForm.title || ''} 
                      onChange={(e) => setBlogForm(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Display Slug</label>
                      <input 
                        type="text" 
                        value={blogForm.slug || ''} 
                        onChange={(e) => setBlogForm(prev => ({ ...prev, slug: e.target.value }))}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs outline-none"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Category</label>
                      <input 
                        type="text" 
                        value={blogForm.category || ''} 
                        onChange={(e) => setBlogForm(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 mb-4">
                    <label className="text-xs font-bold text-slate-700">Cover Image URL</label>
                    <input 
                      type="url" 
                      value={blogForm.imageUrl || ''} 
                      onChange={(e) => setBlogForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 px-3.5 text-xs outline-none font-mono"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 mb-6">
                    <label className="text-xs font-bold text-slate-700">Short Excerpt</label>
                    <textarea 
                      rows={2}
                      value={blogForm.excerpt || ''} 
                      onChange={(e) => setBlogForm(prev => ({ ...prev, excerpt: e.target.value }))}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2 px-3 text-xs outline-none"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 mb-6">
                    <label className="text-xs font-bold text-slate-700">Main Body content</label>
                    <textarea 
                      rows={8}
                      value={blogForm.content || ''} 
                      onChange={(e) => setBlogForm(prev => ({ ...prev, content: e.target.value }))}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg p-3 text-xs font-mono outline-none"
                      required
                    />
                  </div>

                  <div className="flex justify-end gap-3">
                    <button 
                      type="button" 
                      onClick={() => { setEditingBlog(null); setIsCreatingBlog(false); setBlogForm({}); }}
                      className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="px-5 py-2 bg-blue-500 rounded-lg text-xs font-bold text-white cursor-pointer"
                    >
                      Save Article
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        )}

        {/* --- CHATBOT STREAM INBOX --- */}
        {activeTab === 'chatbot' && (
          <motion.div 
            key="chatbot"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden" 
            id="workspace-chatbot"
          >
            <div className="p-5 border-b border-slate-100 flex justify-between items-center flex-wrap gap-4 bg-slate-50">
              <div>
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-[#3182CE]" /> Client Helpdesk & Live Chat Interface
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  See what prospective storefronts are asking your automated bot. Reply directly to customer threads in real-time.
                </p>
              </div>

              <div className="flex gap-2">
                <button 
                  type="button"
                  onClick={handleClearChatHistory}
                  className="px-3 py-1.5 hover:bg-red-50 text-red-600 border border-red-200 rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Clear Chat Thread
                </button>
                <button 
                  type="button"
                  onClick={async () => {
                    const chats = await dbFetchChats();
                    setChats(chats);
                    showAlert("Refreshed!");
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer animate-none"
                >
                  <RefreshCw className="h-3 w-3" /> Sync Messages
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[460px] font-sans">
              {/* Left Pane - System Status overview */}
              <div className="md:col-span-4 border-r border-slate-100 p-5 bg-slate-50/50 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-slate-700 text-xs uppercase tracking-wider mb-3">Relay Properties</h4>
                  <div className="space-y-3.5 text-xs font-sans">
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-slate-500">Service Status</span>
                      <span className="text-emerald-600 font-bold">● Active Stream</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-slate-500">Total Transmissions</span>
                      <span className="font-mono text-slate-800 font-bold">{chats.length} messages</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-slate-500">Visitor Submissions</span>
                      <span className="font-mono text-slate-800 font-bold">
                        {chats.filter(c => c.sender === 'client').length} texts
                      </span>
                    </div>
                    <div className="flex justify-between pb-2">
                      <span className="text-slate-500">Global Presence Mode</span>
                      <span className={`font-bold ${adminPresence.status === 'available' ? 'text-emerald-600 font-bold' : 'text-amber-500'}`}>
                        {adminPresence.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 p-4 bg-slate-100 rounded-lg font-sans">
                    <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                      💡 <strong>Smart Operator Tip:</strong> When setting status to <strong>Away</strong>, an autopilot responder will immediately prompt users to submit email addresses on key actions automatically.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 font-sans">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Shield className="h-4 w-4 text-slate-400" />
                    <span>Verifying administrative socket link...</span>
                  </div>
                </div>
              </div>

              {/* Right Pane - Conversation stream */}
              <div className="md:col-span-8 flex flex-col justify-between bg-white overflow-hidden">
                {/* Chat items list */}
                <div className="p-6 overflow-y-auto max-h-[350px] space-y-4 font-sans">
                  {chats.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-16 text-slate-400 whitespace-nowrap">
                      <Bot className="h-10 w-10 text-slate-300 animate-bounce mb-3 mx-auto" />
                      <p className="text-xs font-bold text-slate-600">Conversation thread is empty.</p>
                      <p className="text-[10px] text-slate-500 mt-1">Simulate sending a message through the widget on the main page!</p>
                    </div>
                  ) : (
                    chats.map((msg) => {
                      const isClient = msg.sender === 'client';
                      return (
                        <div 
                          key={msg.id} 
                          className={`flex ${isClient ? 'justify-start' : 'justify-end'} text-xs font-sans`}
                        >
                          <div className={`max-w-[80%] rounded-xl p-3.5 shadow-sm leading-relaxed ${
                            isClient 
                              ? 'bg-slate-100 border border-slate-150 text-slate-800' 
                              : 'bg-blue-600 text-white font-sans'
                          }`}>
                            <div className="flex justify-between items-center gap-6 mb-1 text-[9px] opacity-75 font-bold uppercase tracking-wider font-mono font-bold">
                              <span>{isClient ? 'Customer Client' : 'You (Admin Operator)'}</span>
                              <span>{msg.timestamp}</span>
                            </div>
                            <p className="font-medium whitespace-pre-wrap">{msg.text}</p>
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={chatsEndRef} />
                </div>

                {/* Send Reply fields */}
                <form onSubmit={handleSendAdminReply} className="p-4 border-t border-slate-100 bg-slate-50/50 flex gap-2 font-sans">
                  <input 
                    type="text" 
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type a response to the live client thread..."
                    className="w-full bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs outline-none focus:border-blue-400 font-sans"
                  />
                  <button
                    type="submit"
                    className="px-4.5 py-2.5 bg-blue-500 hover:bg-blue-600 font-bold rounded-lg text-white text-xs whitespace-nowrap flex items-center gap-1.5 cursor-pointer font-sans border-0"
                  >
                    <Send className="h-3.5 w-3.5 text-white" /> Reply Client
                  </button>
                </form>
              </div>

            </div>
          </motion.div>
        )}
        </AnimatePresence>

      </div>
    </div>
  );
}
