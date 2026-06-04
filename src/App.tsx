import { useState, useEffect } from 'react';
import { Screen, BusinessUser, BlogPost, WorkflowService, LeadSubmission, WorkflowProject, CompanyContactInfo, AdminPresence } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ROICalculator from './components/ROICalculator';
import ServicesDetail, { DEFAULT_SERVICES } from './components/ServicesDetail';
import BlogSection from './components/BlogSection';
import BlogDetail from './components/BlogDetail';
import ContactSection from './components/ContactSection';
import AuthSection from './components/AuthSection';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import WorkflowProjectsSection from './components/WorkflowProjectsSection';
import FAQSection from './components/FAQSection';
import ClientChatbot from './components/ClientChatbot';
import { BLOG_POSTS } from './data/blog';
import { 
  dbFetchLeads, 
  dbInsertLead, 
  dbFetchBlogs, 
  dbFetchProjects, 
  dbFetchContactInfo, 
  dbFetchAdminPresence 
} from './lib/supabase';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string>('auto-text-tailor-shops');

  // Dynamic settings for address, email, location, phone
  const [contactInfo, setContactInfo] = useState<CompanyContactInfo>({
    address: '100 Main St, Suite 200, Fort Worth, TX',
    email: 'growth@mainstreet.ai',
    location: 'Fort Worth, TX',
    phone: '+1 (555) 759-4402'
  });

  // Admin status presence indicator state (Available vs Away)
  const [adminPresence, setAdminPresence] = useState<AdminPresence>({ status: 'available' });

  // Dark/Light Mode state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };


  // Dynamic n8n auto-projects workflows database (editable on Admin Panel)
  const [projectsList, setProjectsList] = useState<WorkflowProject[]>([
    {
      id: 'n8n-missed-call',
      title: 'Twilio + n8n Missed Call Text-back Node',
      description: 'Listens for unanswered storefront calls 24/7 on private Twilio trunks, instantly queries square appointments schema for free duration slots, and dispatches a warm, dynamic text back with booking links inside 4 seconds.',
      platform: 'n8n',
      imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600',
      complexity: 'Medium',
      trigger: 'Unanswered inbound telephone connection logged',
      actions: [
        'Check caller database record via Square Appointments API',
        'Formulate customized markdown text draft with Gemini engine',
        'Deliver compliant 10DLC message containing secure scheduler links'
      ],
      savingHours: 'Saves 12 hrs/week'
    },
    {
      id: 'n8n-overdue-segmentor',
      title: 'n8n Late Checkout Retention Booster',
      description: 'Monitors Square or Clover POS transaction pipelines. When an active customer goes 60+ days without recording any invoice checkouts, it aggregates their top category tags and fires a programmatic, low-friction SMS warm-back.',
      platform: 'n8n',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
      complexity: 'Advanced',
      trigger: 'Transaction countdown surpasses 60 days since last POS checkout',
      actions: [
        'Harvest buyer invoice trends and designer preferences',
        'Compile personalized drop invitation draft with dynamic link',
        'Send automated SMS voucher message verified under carrier guidelines'
      ],
      savingHours: 'Recovers 15% Lost Clients'
    },
    {
      id: 'n8n-google-reviews',
      title: 'Five-Star Google Feedback Loop Node',
      description: 'Auto-triggers minutes after a stylist or tailor logs a finalized checkout status in Square Appointments, waiting exactly 24 hours to execute a beautiful friendly review link delivery. Screens opt-out tags to prevent spam.',
      platform: 'n8n',
      imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600',
      complexity: 'Beginner',
      trigger: 'Service invoice checkout finalized by onsite POS clerk',
      actions: [
        'Validate direct appointment receipt against custom review logs',
        'Hold execution pool for 24-hour customer satisfaction delay',
        'Transmit friendly request copy prompting direct Google review page'
      ],
      savingHours: '3x Review Volume'
    }
  ]);
  
  // Simulated logged-in user state to make the experience fully client-interactive!
  const [currentUser, setCurrentUser] = useState<BusinessUser>({
    businessName: '',
    ownerName: '',
    email: '',
    businessType: '',
    isLoggedIn: false,
    isAdmin: false
  });

  // Dynamic portfolio content and leads capture databases (client-side state persistence)
  const [blogs, setBlogs] = useState<BlogPost[]>(BLOG_POSTS);
  const [services, setServices] = useState<WorkflowService[]>(DEFAULT_SERVICES);
  const [leads, setLeads] = useState<LeadSubmission[]>([
    {
      id: 'lead-1',
      fullName: 'Annette Watson',
      businessName: 'The Dressmaker Tailor Lounge',
      phoneNumber: '202-555-0143',
      email: 'annette@dressmakertailors.com',
      biggestPainPoint: 'Fittings keep us fully offline during peak hours so we miss more than half our incoming calls. Voice mail leads hang up and go cold.',
      submittedAt: new Date(Date.now() - 3 * 3600_000).toLocaleString('en-US'),
      status: 'New'
    },
    {
      id: 'lead-2',
      fullName: 'Marcus Vance',
      businessName: 'Vance Premium Styling Spa',
      phoneNumber: '312-555-0178',
      email: 'marcus@vancestyling.com',
      biggestPainPoint: 'Need a programmatic strategy to check old POS stylist lists and trigger text warm-backs to customers inactive for 60+ days.',
      submittedAt: new Date(Date.now() - 24 * 3600_000).toLocaleString('en-US'),
      status: 'Contacted'
    }
  ]);

  // Load and subscribe/poll databases globally with safety fallbacks
  useEffect(() => {
    async function initDatabases() {
      // 1. Contact / Settings coordinates
      const dbContact = await dbFetchContactInfo(contactInfo);
      setContactInfo(dbContact);

      // 2. n8n Automation Blueprints list
      const dbProjects = await dbFetchProjects(projectsList);
      setProjectsList(dbProjects);

      // 3. Blog articles list
      const dbBlogs = await dbFetchBlogs(blogs);
      setBlogs(dbBlogs);

      // 4. Inbound Submit Leads list
      const dbLeads = await dbFetchLeads(leads);
      setLeads(dbLeads);

      // 5. Admin Availability Status Relay
      const dbPresence = await dbFetchAdminPresence();
      setAdminPresence(dbPresence);
    }
    initDatabases();

    // Active status polling thread to ensure client is aligned with Admin toggle shifts
    const presenceTimer = setInterval(async () => {
      const dbPresence = await dbFetchAdminPresence();
      setAdminPresence(prev => {
        if (prev.status !== dbPresence.status) {
          return dbPresence;
        }
        return prev;
      });
    }, 4000);

    return () => clearInterval(presenceTimer);
  }, []);

  // Simple hash-based router callback to support direct browser bookmarks or deep redirect triggers
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#blog-')) {
        const slug = hash.replace('#blog-', '');
        setSelectedBlogSlug(slug);
        setCurrentScreen('blog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#login') {
        setCurrentScreen('login');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#admin') {
        // Guard admin view
        if (currentUser.isLoggedIn && currentUser.isAdmin) {
          setCurrentScreen('admin');
        } else {
          setCurrentScreen('login');
          window.location.hash = '#login';
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#home' || hash === '') {
        setCurrentScreen('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial parse representation
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentUser]);

  const handleLoginSuccess = (user: BusinessUser) => {
    setCurrentUser(user);
    if (user.isAdmin) {
      setCurrentScreen('admin');
      window.location.hash = '#admin';
    } else {
      setCurrentScreen('home');
      window.location.hash = '#home';
    }
  };

  const handleLogout = () => {
    setCurrentUser({
      businessName: '',
      ownerName: '',
      email: '',
      businessType: '',
      isLoggedIn: false,
      isAdmin: false
    });
    setCurrentScreen('home');
    window.location.hash = '#home';
  };

  const handleAddSubmission = async (formData: {
    fullName: string;
    businessName: string;
    phoneNumber: string;
    email: string;
    biggestPainPoint: string;
  }) => {
    const newSubmission: LeadSubmission = {
      id: 'lead-' + Date.now(),
      fullName: formData.fullName,
      businessName: formData.businessName,
      phoneNumber: formData.phoneNumber,
      email: formData.email,
      biggestPainPoint: formData.biggestPainPoint,
      submittedAt: new Date().toLocaleString('en-US'),
      status: 'New'
    };
    
    setLeads(prev => [newSubmission, ...prev]);
    await dbInsertLead(newSubmission);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col justify-between selection:bg-blue-100 dark:selection:bg-slate-800 selection:text-blue-900 dark:selection:text-slate-350 transition-colors duration-300" id="main-application-frame">
      
      {/* Dynamic Header */}
      <Header 
        currentScreen={currentScreen} 
        setScreen={(scr) => {
          setCurrentScreen(scr);
          window.location.hash = scr === 'home' ? '#home' : scr;
        }} 
        currentUser={currentUser}
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Screen Router Body */}
      <main className="flex-grow">
        {currentScreen === 'home' && (
          <div className="animate-fade-in-up" id="home-view-group">
            {currentUser.isLoggedIn && (
              <div className="bg-emerald-50 border-b border-emerald-150 py-3 text-center" id="welcome-banner">
                <p className="text-xs font-mono font-bold text-emerald-800">
                  Welcome back, <strong>{currentUser.ownerName}</strong>! Managing configurations for <strong>{currentUser.businessName} ({currentUser.businessType})</strong>.
                </p>
              </div>
            )}
            
            <Hero setScreen={(scr) => {
              setCurrentScreen(scr);
              window.location.hash = scr;
            }} />
            
            <Features />
            
            <ROICalculator />
            
            <ServicesDetail servicesList={services} />

            {/* n8n Automation Workflows Section */}
            <WorkflowProjectsSection projectsList={projectsList} />
            
            <BlogSection 
              blogsList={blogs}
              onSelectBlog={setSelectedBlogSlug} 
              setScreen={(scr) => {
                setCurrentScreen(scr);
                window.location.hash = `#blog-${selectedBlogSlug}`;
              }} 
            />

            {/* Frequently Asked Questions */}
            <FAQSection />
            
            <ContactSection onAddSubmission={handleAddSubmission} />
          </div>
        )}

        {currentScreen === 'blog' && (
          <div className="animate-fade-in-up" id="blog-view-group">
            <BlogDetail 
              blogsList={blogs}
              slug={selectedBlogSlug} 
              setScreen={(scr) => {
                setCurrentScreen(scr);
                window.location.hash = scr;
              }}
              onBackToHome={() => {
                setCurrentScreen('home');
                window.location.hash = '#home';
              }}
            />
          </div>
        )}

        {currentScreen === 'login' && (
          <div className="animate-fade-in-up" id="auth-view-group">
            <AuthSection 
              onLoginSuccess={handleLoginSuccess}
            />
          </div>
        )}

        {currentScreen === 'admin' && currentUser.isLoggedIn && currentUser.isAdmin && (
          <div className="animate-fade-in-up" id="admin-view-group">
            <AdminDashboard
              blogs={blogs}
              setBlogs={setBlogs}
              services={services}
              setServices={setServices}
              leads={leads}
              setLeads={setLeads}
              projectsList={projectsList}
              setProjectsList={setProjectsList}
              contactInfo={contactInfo}
              setContactInfo={setContactInfo}
              adminPresence={adminPresence}
              setAdminPresence={setAdminPresence}
              onGoHome={() => {
                setCurrentScreen('home');
                window.location.hash = '#home';
              }}
              onLogout={handleLogout}
            />
          </div>
        )}
      </main>

      {/* Global Brand Footer */}
      {(currentScreen !== 'admin') && (
        <>
          <Footer 
            setScreen={(scr) => {
              setCurrentScreen(scr);
              window.location.hash = scr === 'home' ? '#home' : scr;
            }} 
            contactInfo={contactInfo}
          />
          <ClientChatbot adminPresence={adminPresence} />
        </>
      )}
    </div>
  );
}
