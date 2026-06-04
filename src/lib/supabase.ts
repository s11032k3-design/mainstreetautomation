import { createClient } from '@supabase/supabase-js';
import { LeadSubmission, BlogPost, WorkflowProject, CompanyContactInfo, ChatMessage, AdminPresence } from '../types';

// Read config safely from Vite's import.meta.env with fallback any casting
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL;
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

// Lazy initialization of Supabase client to prevent application crash if environment keys are missing
export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

// --- DDL SCHEMA PRINT FOR THE USER TO PASTE IN SUPABASE SQL EDITOR ---
export const SUPABASE_SCHEMA_SQL = `-- 1. Table for Inbound Contact/Leads
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  business_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email TEXT NOT NULL,
  biggest_pain_point TEXT NOT NULL,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Archived'))
);

-- Enable realtime for leads to immediately sync contacts to Admin UI!
alter publication supabase_realtime add table leads;

-- 2. Table for Dynamic Blog Revisions
CREATE TABLE IF NOT EXISTS blogs (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  read_time TEXT DEFAULT '3 min read',
  category TEXT DEFAULT 'Lead Automation',
  date TEXT NOT NULL,
  image_url TEXT NOT NULL,
  author TEXT NOT NULL,
  author_role TEXT NOT NULL
);

-- 3. Table for n8n Workflow Projects
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  platform TEXT NOT NULL DEFAULT 'n8n',
  image_url TEXT NOT NULL,
  complexity TEXT NOT NULL DEFAULT 'Medium',
  trigger TEXT NOT NULL,
  actions TEXT[] NOT NULL DEFAULT '{}',
  saving_hours TEXT NOT NULL
);

-- Enable realtime for projects
alter publication supabase_realtime add table projects;

-- 4. Table for Company Contact coordinates
CREATE TABLE IF NOT EXISTS company_contact (
  id TEXT PRIMARY KEY DEFAULT 'global_config',
  address TEXT NOT NULL,
  email TEXT NOT NULL,
  location TEXT NOT NULL,
  phone TEXT NOT NULL
);

-- Insert single seed global context
INSERT INTO company_contact (id, address, email, location, phone)
VALUES ('global_config', '100 Main St, Suite 200, Fort Worth, TX', 'growth@mainstreet.ai', 'Fort Worth, TX', '+1 (555) 759-4402')
ON CONFLICT (id) DO NOTHING;

-- 5. Table for Real-time Chatbot Messages
CREATE TABLE IF NOT EXISTS chatbot_messages (
  id TEXT PRIMARY KEY,
  sender TEXT CHECK (sender IN ('client', 'admin')),
  text TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable realtime for live messaging sync
alter publication supabase_realtime add table chatbot_messages;

-- 6. Table for Live Admin Presence indicator
CREATE TABLE IF NOT EXISTS admin_presence (
  id TEXT PRIMARY KEY DEFAULT 'singleton',
  status TEXT NOT NULL CHECK (status IN ('available', 'away')),
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Seed start presence
INSERT INTO admin_presence (id, status) VALUES ('singleton', 'available') ON CONFLICT (id) DO NOTHING;

-- Enable realtime for presence
alter publication supabase_realtime add table admin_presence;
`;

// Helper storage utility keys for offline-first localStorage fallback
const STORAGE_KEYS = {
  LEADS: 'mainstreet_local_leads',
  BLOGS: 'mainstreet_local_blogs',
  PROJECTS: 'mainstreet_local_projects',
  CONTACT: 'mainstreet_local_contact',
  CHATS: 'mainstreet_local_chats',
  PRESENCE: 'mainstreet_local_presence'
};

// ==================== DATABASE OPERATION BRIDGE ====================

// --- 1. LEADS OPERATIONS ---
export async function dbFetchLeads(defaultLeads: LeadSubmission[]): Promise<LeadSubmission[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('submitted_at', { ascending: false });
      
      if (!error && data) {
        return data.map(item => ({
          id: item.id,
          fullName: item.full_name,
          businessName: item.business_name,
          phoneNumber: item.phone_number,
          email: item.email,
          biggestPainPoint: item.biggest_pain_point,
          submittedAt: new Date(item.submitted_at).toLocaleString('en-US'),
          status: item.status as any
        }));
      }
      console.warn("Supabase query fallback to localStorage due to database read error or missing schema:", error);
    } catch (err) {
      console.error(err);
    }
  }

  // LocalStorage Fallback
  const cached = localStorage.getItem(STORAGE_KEYS.LEADS);
  if (cached) {
    return JSON.parse(cached);
  } else {
    localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(defaultLeads));
    return defaultLeads;
  }
}

export async function dbInsertLead(lead: LeadSubmission): Promise<void> {
  const localLeads = await dbFetchLeads([]);
  const updated = [lead, ...localLeads];
  localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(updated));

  if (supabase) {
    try {
      await supabase.from('leads').insert({
        id: lead.id,
        full_name: lead.fullName,
        business_name: lead.businessName,
        phone_number: lead.phoneNumber,
        email: lead.email,
        biggest_pain_point: lead.biggestPainPoint,
        status: lead.status
      });
    } catch (err) {
      console.error("Failed to insert lead into Supabase:", err);
    }
  }
}

export async function dbUpdateLeadStatus(leadId: string, status: 'New' | 'Contacted' | 'Archived'): Promise<void> {
  const localLeads = await dbFetchLeads([]);
  const updated = localLeads.map(l => l.id === leadId ? { ...l, status } : l);
  localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(updated));

  if (supabase) {
    try {
      await supabase.from('leads').update({ status }).eq('id', leadId);
    } catch (err) {
      console.error(err);
    }
  }
}

export async function dbDeleteLead(leadId: string): Promise<void> {
  const localLeads = await dbFetchLeads([]);
  const updated = localLeads.filter(l => l.id !== leadId);
  localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(updated));

  if (supabase) {
    try {
      await supabase.from('leads').delete().eq('id', leadId);
    } catch (err) {
      console.error(err);
    }
  }
}

// --- 2. BLOGS OPERATIONS ---
export async function dbFetchBlogs(defaultBlogs: BlogPost[]): Promise<BlogPost[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('id', { ascending: false });
        
      if (!error && data && data.length > 0) {
        return data.map(item => ({
          id: item.id,
          slug: item.slug,
          title: item.title,
          excerpt: item.excerpt,
          content: item.content,
          readTime: item.read_time,
          category: item.category,
          date: item.date,
          imageUrl: item.image_url,
          author: item.author,
          authorRole: item.author_role
        }));
      }
    } catch (err) {
      console.error(err);
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.BLOGS);
  if (cached) {
    return JSON.parse(cached);
  } else {
    localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(defaultBlogs));
    return defaultBlogs;
  }
}

export async function dbSaveBlog(blog: BlogPost, isNew: boolean): Promise<void> {
  const localBlogs = await dbFetchBlogs([]);
  let updated: BlogPost[];
  if (isNew) {
    updated = [blog, ...localBlogs];
  } else {
    updated = localBlogs.map(b => b.id === blog.id ? blog : b);
  }
  localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(updated));

  if (supabase) {
    try {
      if (isNew) {
        await supabase.from('blogs').insert({
          id: blog.id,
          slug: blog.slug,
          title: blog.title,
          excerpt: blog.excerpt,
          content: blog.content,
          read_time: blog.readTime,
          category: blog.category,
          date: blog.date,
          image_url: blog.imageUrl,
          author: blog.author,
          author_role: blog.authorRole
        });
      } else {
        await supabase.from('blogs').update({
          slug: blog.slug,
          title: blog.title,
          excerpt: blog.excerpt,
          content: blog.content,
          read_time: blog.readTime,
          category: blog.category,
          date: blog.date,
          image_url: blog.imageUrl,
          author: blog.author,
          author_role: blog.authorRole
        }).eq('id', blog.id);
      }
    } catch (err) {
      console.error(err);
    }
  }
}

export async function dbDeleteBlog(blogId: string): Promise<void> {
  const localBlogs = await dbFetchBlogs([]);
  const updated = localBlogs.filter(b => b.id !== blogId);
  localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(updated));

  if (supabase) {
    try {
      await supabase.from('blogs').delete().eq('id', blogId);
    } catch (err) {
      console.error(err);
    }
  }
}

// --- 3. PROJECTS / WORKFLOWS OPERATIONS ---
export async function dbFetchProjects(defaultProjects: WorkflowProject[]): Promise<WorkflowProject[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('id', { ascending: true });
        
      if (!error && data && data.length > 0) {
        return data.map(item => ({
          id: item.id,
          title: item.title,
          description: item.description,
          platform: item.platform as any,
          imageUrl: item.image_url,
          complexity: item.complexity as any,
          trigger: item.trigger,
          actions: item.actions || [],
          savingHours: item.saving_hours
        }));
      }
    } catch (err) {
      console.error(err);
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  if (cached) {
    return JSON.parse(cached);
  } else {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(defaultProjects));
    return defaultProjects;
  }
}

export async function dbSaveProject(project: WorkflowProject, isNew: boolean): Promise<void> {
  const localProjects = await dbFetchProjects([]);
  let updated: WorkflowProject[];
  if (isNew) {
    updated = [project, ...localProjects];
  } else {
    updated = localProjects.map(p => p.id === project.id ? project : p);
  }
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(updated));

  if (supabase) {
    try {
      if (isNew) {
        await supabase.from('projects').insert({
          id: project.id,
          title: project.title,
          description: project.description,
          platform: project.platform,
          image_url: project.imageUrl,
          complexity: project.complexity,
          trigger: project.trigger,
          actions: project.actions,
          saving_hours: project.savingHours
        });
      } else {
        await supabase.from('projects').update({
          title: project.title,
          description: project.description,
          platform: project.platform,
          image_url: project.imageUrl,
          complexity: project.complexity,
          trigger: project.trigger,
          actions: project.actions,
          saving_hours: project.savingHours
        }).eq('id', project.id);
      }
    } catch (err) {
      console.error(err);
    }
  }
}

export async function dbDeleteProject(id: string): Promise<void> {
  const localProjects = await dbFetchProjects([]);
  const updated = localProjects.filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(updated));

  if (supabase) {
    try {
      await supabase.from('projects').delete().eq('id', id);
    } catch (err) {
      console.error(err);
    }
  }
}

// --- 4. GLOBAL CONTACT INFO OPERATIONS ---
export async function dbFetchContactInfo(defaultContact: CompanyContactInfo): Promise<CompanyContactInfo> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('company_contact')
        .select('*')
        .eq('id', 'global_config')
        .maybeSingle();
        
      if (!error && data) {
        return {
          address: data.address,
          email: data.email,
          location: data.location,
          phone: data.phone
        };
      }
    } catch (err) {
      console.error(err);
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.CONTACT);
  if (cached) {
    return JSON.parse(cached);
  } else {
    localStorage.setItem(STORAGE_KEYS.CONTACT, JSON.stringify(defaultContact));
    return defaultContact;
  }
}

export async function dbSaveContactInfo(info: CompanyContactInfo): Promise<void> {
  localStorage.setItem(STORAGE_KEYS.CONTACT, JSON.stringify(info));

  if (supabase) {
    try {
      await supabase.from('company_contact').upsert({
        id: 'global_config',
        address: info.address,
        email: info.email,
        location: info.location,
        phone: info.phone
      });
    } catch (err) {
      console.error(err);
    }
  }
}

// --- 5. CHATBOT MESSAGES OPERATIONS ---
export async function dbFetchChats(): Promise<ChatMessage[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('chatbot_messages')
        .select('*')
        .order('timestamp', { ascending: true });
        
      if (!error && data) {
        return data.map(item => ({
          id: item.id,
          sender: item.sender as any,
          text: item.text,
          timestamp: new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }));
      }
    } catch (err) {
      console.error(err);
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.CHATS);
  return cached ? JSON.parse(cached) : [
    {
      id: 'bot-1',
      sender: 'admin',
      text: 'Hi there! Welcome to Mainstreet Automation. How can we help automate your storefront workflow today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ];
}

export async function dbSendChatMessage(message: ChatMessage): Promise<void> {
  // Update local
  const currentChats = await dbFetchChats();
  const updated = [...currentChats, message];
  localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(updated));

  if (supabase) {
    try {
      await supabase.from('chatbot_messages').insert({
        id: message.id,
        sender: message.sender,
        text: message.text
      });
    } catch (err) {
      console.error(err);
    }
  }
}

export async function dbClearChats(): Promise<void> {
  localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify([
    {
      id: 'bot-1',
      sender: 'admin',
      text: 'Hi there! Welcome to Mainstreet Automation. How can we help automate your storefront workflow today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]));

  if (supabase) {
    try {
      await supabase.from('chatbot_messages').delete().neq('id', 'bot-1');
    } catch (err) {
      console.error(err);
    }
  }
}

// --- 6. ADMIN PRESENCE OPERATIONS ---
export async function dbFetchAdminPresence(): Promise<AdminPresence> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('admin_presence')
        .select('*')
        .eq('id', 'singleton')
        .maybeSingle();
        
      if (!error && data) {
        return {
          status: data.status as any
        };
      }
    } catch (err) {
      console.error(err);
    }
  }

  const cached = localStorage.getItem(STORAGE_KEYS.PRESENCE);
  return cached ? JSON.parse(cached) : { status: 'available' };
}

export async function dbSaveAdminPresence(status: 'available' | 'away'): Promise<void> {
  localStorage.setItem(STORAGE_KEYS.PRESENCE, JSON.stringify({ status }));

  if (supabase) {
    try {
      await supabase.from('admin_presence').upsert({
        id: 'singleton',
        status: status,
        last_updated: new Date().toISOString()
      });
    } catch (err) {
      console.error(err);
    }
  }
}
