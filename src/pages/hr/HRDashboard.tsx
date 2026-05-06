import { type ReactNode, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import hrImage from '../../images/image3.png';
import {
  Users, Search, Plus, Download, Zap, CheckCircle2, X, FileBarChart, ShieldCheck, Calendar, Check, XCircle, Megaphone, Trophy, Star, AlertTriangle, Smile, BookOpen, Network, TrendingUp, ClipboardList, FileText, UserPlus, LogOut, MapPin, Eye, Trash2, Loader2, BadgeIndianRupee
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

// --- TYPES & INTERFACES ---

interface Employee {
  id: number;
  name: string;
  role: string;
  dept: string;
  salary: number;
  isMVP: boolean;
  joinDate?: string;
}

interface RequestItem {
  id: number;
  name: string;
  type: string;
  reason: string;
  date: string;
}

interface Job {
  id: number;
  title: string;
  dept: string;
  applicants: number;
  status: string;
}

interface Payslip {
  id: string;
  empId: number | string;
  name: string;
  month: string;
  amount: number;
  date: string;
}

interface Announcement {
  id: number;
  title: string;
  tag: string;
  time: string;
}

interface Training {
  id: number;
  title: string;
  instructor: string;
  enrollees: number;
  status: 'Active' | 'Completed' | 'Upcoming';
  completion: number;
}

interface LeaveData {
  id: number;
  employee: string;
  type: string;
  days: number;
  startDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}


interface Policy {
  id: number;
  title: string;
  content: string;
  type: 'text' | 'pdf';
  lastUpdated: string;
}

interface SidebarIconProps {
  icon: ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
  isLogout?: boolean;
}

interface StatCardProps {
  icon: ReactNode;
  value: string | number;
  label: string;
  color: string;
}

interface SparkCardProps {
  children: ReactNode;
  className?: string;
  overflowVisible?: boolean;
}

// --- DATA ---

const attendanceData = [
  { day: 'Mon', present: 80, vibe: 90 }, { day: 'Tue', present: 85, vibe: 88 },
  { day: 'Wed', present: 82, vibe: 94 }, { day: 'Thu', present: 90, vibe: 92 },
  { day: 'Fri', present: 88, vibe: 96 }, { day: 'Sat', present: 40, vibe: 85 },
  { day: 'Sun', present: 35, vibe: 80 },
];

const performanceData = [
  { dept: 'Tech', rating: 4.5 }, { dept: 'Design', rating: 4.2 },
  { dept: 'HR', rating: 4.8 }, { dept: 'Admin', rating: 4.0 }
];

const SparkCard: React.FC<SparkCardProps> = ({ children, className = "", overflowVisible = false }) => (
  <div className={`relative ${overflowVisible ? 'overflow-visible' : 'overflow-hidden'} bg-white/5 backdrop-blur-xl border border-white/10 transition-all duration-300 rounded-[2.5rem] hover:bg-purple-500/10 hover:border-purple-500/50 hover:border-l-4 hover:border-l-purple-600 ${className}`}>
    {children}
  </div>
);

// --- MAIN COMPONENT ---

const DarkHRDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Dashboard');
  const [payStatus, setPayStatus] = useState<'pending' | 'loading' | 'success'>('pending');
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [isAddingReport, setIsAddingReport] = useState<boolean>(false);
  const [isAddingPolicy, setIsAddingPolicy] = useState<boolean>(false);
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isAddingTraining, setIsAddingTraining] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [staffSearch, setStaffSearch] = useState<string>('');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [announcements, setAnnouncements] = useState<(Announcement & { timestamp: number })[]>([
    { id: 1, title: 'Annual Hackathon 2026 Starting Soon', tag: 'Event', time: '2h ago', timestamp: Date.now() - 2 * 60 * 60 * 1000 },
    { id: 2, title: 'New Health Insurance Policy Updated', tag: 'Update', time: '5h ago', timestamp: Date.now() - 5 * 60 * 60 * 1000 }
  ]);
  const [isAnnouncementModalOpen, setIsAnnouncementModalOpen] = useState<boolean>(false);
  const [announcementForm, setAnnouncementForm] = useState({ title: '', tag: '' });

  // Function to format time difference
  const getTimeAgo = (timestamp: number): string => {
    const now = Date.now();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'just now';
  };

  // Filter announcements older than 24 hours
  const validAnnouncements = announcements.filter(a => {
    const ageInHours = (Date.now() - a.timestamp) / (1000 * 60 * 60);
    return ageInHours < 24;
  });

  // Add announcement handler
  const handleAddAnnouncement = () => {
    if (announcementForm.title.trim()) {
      const newAnnouncement: Announcement & { timestamp: number } = {
        id: Math.max(...announcements.map(a => a.id), 0) + 1,
        title: announcementForm.title,
        tag: announcementForm.tag || 'General',
        time: 'just now',
        timestamp: Date.now()
      };
      setAnnouncements([newAnnouncement, ...announcements]);
      setAnnouncementForm({ title: '', tag: '' });
      setIsAnnouncementModalOpen(false);
    }
  };

  const [employees, setEmployees] = useState<Employee[]>([
    { id: 1, name: 'Shrushti Desu', role: 'Software Engineer', dept: 'Tech', salary: 85000, isMVP: true, joinDate: '2022-01-15' },
    { id: 2, name: 'Ananya Rao', role: 'Product Designer', dept: 'Design', salary: 72000, isMVP: false, joinDate: '2022-06-20' },
    { id: 3, name: 'Rahul Sharma', role: 'DevOps Lead', dept: 'Tech', salary: 95000, isMVP: true, joinDate: '2021-03-10' },
    { id: 4, name: 'Priya Singh', role: 'HR Manager', dept: 'Admin', salary: 65000, isMVP: false, joinDate: '2020-11-05' },
    { id: 5, name: 'Vikram Seth', role: 'Data Analyst', dept: 'Tech', salary: 78000, isMVP: false, joinDate: '2022-04-12' },
    { id: 6, name: 'Kavya Iyer', role: 'Frontend Developer', dept: 'Tech', salary: 80000, isMVP: true, joinDate: '2023-02-18' },
    { id: 7, name: 'Arjun Mehta', role: 'Backend Developer', dept: 'Tech', salary: 87000, isMVP: false, joinDate: '2022-08-10' },
    { id: 8, name: 'Sneha Patel', role: 'UI/UX Designer', dept: 'Design', salary: 70000, isMVP: true, joinDate: '2021-09-25' },
    { id: 9, name: 'Rohit Kumar', role: 'QA Engineer', dept: 'Tech', salary: 68000, isMVP: false, joinDate: '2020-12-30' },
    { id: 10, name: 'Meera Nair', role: 'HR Executive', dept: 'Admin', salary: 60000, isMVP: false, joinDate: '2023-01-05' },
    { id: 11, name: 'Siddharth Jain', role: 'Product Manager', dept: 'Admin', salary: 98000, isMVP: true, joinDate: '2021-07-14' },
    { id: 12, name: 'Pooja Reddy', role: 'Recruiter', dept: 'Admin', salary: 62000, isMVP: false, joinDate: '2022-03-22' },
    { id: 13, name: 'Karthik Reddy', role: 'Full Stack Developer', dept: 'Tech', salary: 92000, isMVP: true, joinDate: '2021-05-19' },
    { id: 14, name: 'Aisha Khan', role: 'Business Analyst', dept: 'Admin', salary: 75000, isMVP: false, joinDate: '2022-11-11' },
    { id: 15, name: 'Nikhil Verma', role: 'System Engineer', dept: 'Tech', salary: 83000, isMVP: false, joinDate: '2020-08-27' }
  ]);

  const [requests, setRequests] = useState<RequestItem[]>([
    { id: 2, name: 'Kavya Iyer', type: 'Leave', reason: 'Medical', date: 'May 04' }
  ]);

  const [wfhRequests, setWfhRequests] = useState<RequestItem[]>([
    { id: 1, name: 'Vikram Seth', type: 'WFH', reason: 'Home Repairs', date: 'May 02' },
    { id: 3, name: 'Rahul Sharma', type: 'WFH', reason: 'Family Event', date: 'May 06' }
  ]);

  const [jobs] = useState<Job[]>([
    { id: 1, title: 'Frontend Developer', dept: 'Tech', applicants: 12, status: 'Open' },
    { id: 2, title: 'UI/UX Intern', dept: 'Design', applicants: 45, status: 'Urgent' }
  ]);

  const [reports, setReports] = useState<string[]>([
    'Payroll_April_26.pdf', 'Performance_Review_Q1.pdf', 'Audit_Log_Security.csv'
  ]);

  const [policies, setPolicies] = useState<Policy[]>([
    { id: 1, title: 'Code of Conduct', content: 'This document outlines the expected behavior and ethical standards for all employees...', type: 'text', lastUpdated: '2026-04-15' },
    { id: 2, title: 'Leave Policy', content: 'Employees are entitled to various types of leave including annual, sick, and maternity leave...', type: 'text', lastUpdated: '2026-03-20' },
    { id: 3, title: 'Remote Work Policy', content: 'Guidelines for working remotely, including equipment requirements and communication protocols...', type: 'pdf', lastUpdated: '2026-02-10' },
    { id: 4, title: 'Health Benefits', content: 'Comprehensive health insurance coverage and wellness programs available to employees...', type: 'text', lastUpdated: '2026-01-05' },
    { id: 5, title: 'Travel Policy', content: 'Reimbursement guidelines and approval process for business travel expenses...', type: 'pdf', lastUpdated: '2025-12-18' },
    { id: 6, title: 'ESOP Terms', content: 'Employee Stock Ownership Plan details, eligibility criteria, and vesting schedules...', type: 'text', lastUpdated: '2025-11-30' }
  ]);

  const [generatedPayslips, setGeneratedPayslips] = useState<Payslip[]>([
    { id: 'PS-4401', empId: 1, name: 'Shrushti Desu', month: 'April', amount: 85000, date: '2026-04-30' }
  ]);

  const [trainings, setTrainings] = useState<Training[]>([
    { id: 1, title: 'Advanced React Patterns', instructor: 'John Doe', enrollees: 25, status: 'Active', completion: 65 },
    { id: 2, title: 'UI/UX Design Fundamentals', instructor: 'Sarah Smith', enrollees: 18, status: 'Active', completion: 45 },
    { id: 3, title: 'Leadership Skills', instructor: 'Mike Johnson', enrollees: 12, status: 'Upcoming', completion: 0 }
  ]);

  const [leaveData, setLeaveData] = useState<LeaveData[]>([
    { id: 1, employee: 'Shrushti Desu', type: 'Casual', days: 3, startDate: '2026-05-08', status: 'Pending' },
    { id: 2, employee: 'Rahul Sharma', type: 'Sick', days: 1, startDate: '2026-05-05', status: 'Approved' },
    { id: 3, employee: 'Priya Singh', type: 'Annual', days: 5, startDate: '2026-05-12', status: 'Pending' },
    
  ]);

  const [attendanceStatus, setAttendanceStatus] = useState<Record<number, string>>({
    1: 'Present',
    2: 'WFH',
    3: 'Present',
    4: 'On Leave',
    5: 'Present'
  });

  const [hrDetails] = useState({
    name: 'Shrushti Desu',
    role: 'HR Manager',
    email: 'shrushti.desu@company.com',
    phone: '+91 98765 43210',
    dept: 'Human Resources',
    experience: '4 years',
    avatar: 'SD'
  });

  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: '', role: '', dept: '', salary: '' });
  const [isEditingEmployee, setIsEditingEmployee] = useState<boolean>(false);
  const [editingEmployeeId, setEditingEmployeeId] = useState<number | null>(null);
  const [reportForm, setReportForm] = useState({ name: '' });
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [policyForm, setPolicyForm] = useState({ title: '', content: '', type: 'text' as 'text' | 'pdf' });
  const [slipForm, setSlipForm] = useState({ empId: '', amount: '', month: 'April' });
  const [trainingForm, setTrainingForm] = useState({ title: '', instructor: '' });

  const resetEmployeeForm = () => {
    setFormData({ name: '', role: '', dept: '', salary: '' });
    setIsEditingEmployee(false);
    setEditingEmployeeId(null);
  };
  const handleProfileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];

  if (file) {
    const imageUrl = URL.createObjectURL(file);
    setProfileImage(imageUrl);
  }
};

  const startEditEmployee = (employee: Employee) => {
    setFormData({ name: employee.name, role: employee.role, dept: employee.dept, salary: String(employee.salary) });
    setEditingEmployeeId(employee.id);
    setIsEditingEmployee(true);
    setIsAdding(true);
  };

  const handleSaveEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditingEmployee && editingEmployeeId !== null) {
      setEmployees(prevEmployees => prevEmployees.map(emp =>
        emp.id === editingEmployeeId
          ? { ...emp, name: formData.name, role: formData.role, dept: formData.dept, salary: parseInt(formData.salary) || 0 }
          : emp
      ));
    } else {
      setEmployees([...employees, {
        id: employees.length + 1,
        name: formData.name,
        role: formData.role,
        dept: formData.dept,
        salary: parseInt(formData.salary) || 0,
        performance: 'Steady',
        rating: 3.5,
        joinDate: new Date().toISOString().split('T')[0]
      }]);
    }

    setIsAdding(false);
    resetEmployeeForm();
  };

  // Filtered Logic
  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => 
      emp.name.toLowerCase().includes(staffSearch.toLowerCase()) ||
      emp.dept.toLowerCase().includes(staffSearch.toLowerCase())
    );
  }, [employees, staffSearch]);

  const handleLogout = () => { window.location.reload(); };

  const dispatchPayslip = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find(ex => ex.id === parseInt(slipForm.empId));
    if(!emp) return alert("ID Not Found!");
    const newSlip: Payslip = { 
        id: `PS-${Math.floor(Math.random()*9000)}`, 
        name: emp.name, 
        empId: slipForm.empId,
        amount: parseInt(slipForm.amount) || 0,
        month: slipForm.month,
        date: '2026-04-30' 
    };
    setGeneratedPayslips([newSlip, ...generatedPayslips]);
    setIsGenerating(false); 
    setSlipForm({ empId: '', amount: '', month: 'April' });
  };

  const handleReleaseFunds = () => {
    setPayStatus('loading');
    setTimeout(() => setPayStatus('success'), 2000);
  };

  const handleAddReport = (e: React.FormEvent) => {
    e.preventDefault();
    if(reportForm.name) {
      setReports([`${reportForm.name}.pdf`, ...reports]);
      setReportForm({ name: '' });
      setIsAddingReport(false);
    }
  };

  const handleAddPolicy = (e: React.FormEvent) => {
    e.preventDefault();
    if (policyForm.title && policyForm.content) {
      const newPolicy: Policy = {
        id: Math.max(...policies.map(p => p.id), 0) + 1,
        title: policyForm.title,
        content: policyForm.content,
        type: policyForm.type,
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      setPolicies([newPolicy, ...policies]);
      setPolicyForm({ title: '', content: '', type: 'text' });
      setIsAddingPolicy(false);
    }
  };

  const handleAddTraining = (e: React.FormEvent) => {
    e.preventDefault();
    if (trainingForm.title) {
      setTrainings([{
        id: trainings.length + 1,
        title: trainingForm.title,
        instructor: trainingForm.instructor,
        enrollees: 0,
        status: 'Upcoming',
        completion: 0
      }, ...trainings]);
      setTrainingForm({ title: '', instructor: '' });
      setIsAddingTraining(false);
    }
  };

  const approveLeave = (leaveId: number) => {
    setLeaveData(prevData =>
      prevData.map(leave =>
        leave.id === leaveId ? { ...leave, status: 'Approved' } : leave
      )
    );
  };

  const rejectLeave = (leaveId: number) => {
    setLeaveData(prevData =>
      prevData.map(leave =>
        leave.id === leaveId ? { ...leave, status: 'Rejected' } : leave
      )
    );
  };

  const updateAttendanceStatus = (empId: number, status: string) => {
    setAttendanceStatus(prev => ({ ...prev, [empId]: status }));
  };

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-700">
      
<div className="relative mt-20 mb-10"> {/* Container to handle the overflow space */}
 {/* HR Details Card */}
<div className="relative mt-10 mb-6"> {/* mt-24 gives room for the head to pop up */}
  {/* HR Details Card */}
{/* HR Details Card Wrapper */}
<div className="relative mt-28 mb-6"> {/* mt-28 provides space for the head to pop out */}
  <SparkCard overflowVisible className="relative p-6 md:p-8 bg-gradient-to-r from-purple-600/20 to-cyan-500/20 h-48 md:h-56">
    <div className="flex h-full items-center">
      
      {/* LEFT: HR Details & Contact Info */}
      <div className="flex-1 space-y-4 z-10">
        <div className="flex items-center gap-4">
          {profileImage ? (
  <img
    src={profileImage}
    alt="Profile"
    className="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-400 shadow-lg"
  />
) : (
  <div className="w-14 h-14 bg-gradient-to-tr from-purple-500 to-cyan-400 rounded-2xl flex items-center justify-center font-black text-lg text-white shadow-lg">
    {hrDetails.avatar}
  </div>
)}
          <div>
            <h3 className="text-2xl font-black text-white leading-tight">Welcome back, {hrDetails.name.split(' ')[0]}!</h3>
            <p className="text-cyan-400 font-bold text-base">{hrDetails.role}</p>
          </div>
        </div>
        
        {/* Contact Info Grid - Exactly like your reference */}
        <div className="grid grid-cols-2 gap-x-10 gap-y-2 max-w-lg">
          <div className="flex flex-col">
            <span className="text-slate-500 font-black uppercase text-[8px] tracking-wider">Email Address</span>
            <span className="text-white text-xs opacity-90 truncate">{hrDetails.email}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-slate-500 font-black uppercase text-[8px] tracking-wider">Contact Number</span>
            <span className="text-white text-xs opacity-90">{hrDetails.phone}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-slate-500 font-black uppercase text-[8px] tracking-wider">Experience</span>
            <span className="text-white text-sm font-black">{hrDetails.experience}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-slate-500 font-black uppercase text-[8px] tracking-wider">Department</span>
            <span className="text-white text-sm font-black">{hrDetails.dept}</span>
          </div>
          
        </div>
        <div className="mt-6">
         <button
  onClick={() => setShowProfileModal(true)}
  className="inline-flex items-center justify-center rounded-2xl bg-cyan-500 px-6 py-3 text-xs font-black uppercase tracking-widest text-black transition hover:bg-cyan-400"
>
  View Profile
</button>
        </div>
      </div>

      {/* RIGHT: Illustration pinned to the bottom start line */}
      {/* RIGHT: Illustration perfectly flush with bottom */}
{/* RIGHT: Illustration adjusted for perfect bottom alignment */}
<div className="absolute right-0 bottom-0 pointer-events-none flex items-end">
  <img 
    src={hrImage} 
    alt="HR Illustration" 
    className="w-[280px] md:w-[400px] lg:w-[460px] object-contain drop-shadow-2xl"
    style={{ 
      marginBottom: '-0px', // Slightly less than before to pull it back up
      transform: 'translateY(0)', 
      marginTop: '-150px' 
    }}
  />
</div>

    </div>
  </SparkCard>
  {showProfileModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">

    <div className="relative w-full max-w-2xl rounded-[2rem] border border-white/10 bg-[#0B1020] p-6 shadow-2xl">

      {/* CLOSE BUTTON */}
      <button
        onClick={() => setShowProfileModal(false)}
        className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-red-500 flex items-center justify-center transition-all"
      >
        <X size={18} className="text-white" />
      </button>

      {/* TOP SECTION */}

<div className="flex items-center gap-4 mb-8">

  {/* PROFILE IMAGE SECTION */}
  <div className="relative">

    {profileImage ? (
      <img
        src={profileImage}
        alt="Profile"
        className="w-20 h-20 rounded-2xl object-cover border-2 border-cyan-400 shadow-lg"
      />
    ) : (
      <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-3xl font-black text-white shadow-lg">
        {hrDetails.avatar}
      </div>
    )}

    <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 border-2 border-[#0B1020] rounded-full"></div>

    <input
      type="file"
      accept="image/*"
      id="profileUpload"
      className="hidden"
      onChange={handleProfileUpload}
    />

    <label
      htmlFor="profileUpload"
      className="absolute -bottom-2 -right-2 cursor-pointer w-8 h-8 rounded-full bg-cyan-500 hover:bg-cyan-400 flex items-center justify-center shadow-lg transition-all"
    >
      <Plus size={16} className="text-black" />
    </label>

  </div>

  {/* NAME DETAILS */}
  <div>
    <h2 className="text-3xl font-black text-white">
      {hrDetails.name}
    </h2>

    <p className="text-cyan-400 font-bold text-base mt-1">
      HR Manager
    </p>

    <p className="text-slate-500 text-xs uppercase tracking-widest font-black mt-2">
      HRM2401
    </p>
  </div>

</div>
      {/* DETAILS GRID */}
      <div className="grid grid-cols-2 gap-4">

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">
            Email
          </p>

          <h3 className="text-white text-sm font-bold break-all">
            {hrDetails.email}
          </h3>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">
            Phone
          </p>

          <h3 className="text-white text-sm font-bold">
            {hrDetails.phone}
          </h3>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">
            Department
          </p>

          <h3 className="text-white text-sm font-bold">
            Human Resources
          </h3>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">
            Experience
          </p>

          <h3 className="text-white text-sm font-bold">
            4 Years
          </h3>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">
            Employee ID
          </p>

          <h3 className="text-white text-sm font-bold">
            HRM2401
          </h3>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">
            Office
          </p>

          <h3 className="text-white text-sm font-bold">
            Hyderabad HQ
          </h3>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">
            Joining Date
          </p>

          <h3 className="text-white text-sm font-bold">
            15 Jan 2022
          </h3>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">
            Access Level
          </p>

          <div className="inline-flex px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-widest">
            Administrator
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">
            Recruitment
          </p>

          <div className="inline-flex px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-[10px] font-black uppercase tracking-widest">
            Active Hiring
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2">
            Employees Managed
          </p>

          <h3 className="text-white text-sm font-bold">
            150+
          </h3>
        </div>

      </div>

    </div>
  </div>
)}
</div>
</div>
</div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <StatCard icon={<Users size={24} />} value={employees.length} label="Total Staff" color="text-purple-400" />
        <StatCard icon={<CheckCircle2 size={24} />} value={Object.values(attendanceStatus).filter(s => s === 'Present').length} label="Present Today" color="text-emerald-400" />
        <StatCard icon={<Smile size={24} />} value={Object.values(attendanceStatus).filter(s => s === 'WFH').length} label="Work From Home" color="text-cyan-400" />
        <StatCard icon={<AlertTriangle size={24} />} value={Object.values(attendanceStatus).filter(s => s === 'On Leave').length} label="On Leave" color="text-rose-400" />
        <StatCard icon={<Zap size={24} />} value={wfhRequests.length} label="WFH Requests" color="text-yellow-400" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <SparkCard className="p-8 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-white text-lg">Attendance & Vibe Trends</h3>
            <div className="flex gap-4 text-[10px] font-black uppercase">
              <span className="flex items-center gap-2"><div className="w-2 h-2 bg-cyan-400 rounded-full" /> Attendance</span>
              <span className="flex items-center gap-2"><div className="w-2 h-2 bg-purple-500 rounded-full" /> Vibe</span>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData}>
                <defs>
                  <linearGradient id="colorP" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorV" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis hide />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderRadius: '15px', border: 'none' }} />
                <Area type="monotone" dataKey="present" stroke="#06b6d4" strokeWidth={3} fill="url(#colorP)" />
                <Area type="monotone" dataKey="vibe" stroke="#a855f7" strokeWidth={3} fill="url(#colorV)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SparkCard>

        {/* Announcement System */}
        <SparkCard className="p-8">
          <div className="flex items-center gap-2 mb-6">
            <Megaphone size={20} className="text-cyan-400" />
            <h3 className="font-bold text-white text-lg">Broadcaster</h3>
          </div>
          <div className="space-y-4">
            {validAnnouncements.length > 0 ? (
              validAnnouncements.map(item => (
                <div key={item.id} className="group/item cursor-pointer p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all">
                  <p className="text-xs font-bold text-white group-hover/item:text-cyan-400 transition-colors">{item.title}</p>
                  <div className="flex justify-between mt-2">
                    <span className="text-[10px] font-black uppercase text-slate-500">{item.tag}</span>
                    <span className="text-[10px] font-black uppercase text-slate-500">{getTimeAgo(item.timestamp)}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500 text-center py-4">No announcements</p>
            )}
            <button onClick={() => setIsAnnouncementModalOpen(true)} className="w-full py-3 rounded-xl border border-dashed border-white/10 text-[10px] font-black uppercase hover:bg-white/5 transition-all mt-4">Create Announcement</button>
          </div>
        </SparkCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Breakdown Chart */}
        <SparkCard className="p-8">
          <h3 className="font-bold text-white text-lg mb-6">Department Distribution</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart barSize={28} data={[
                { dept: 'Tech', count: employees.filter(e => e.dept === 'Tech').length },
                { dept: 'Design', count: employees.filter(e => e.dept === 'Design').length },
                { dept: 'Admin', count: employees.filter(e => e.dept === 'Admin').length }
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis hide />
                <Tooltip
  contentStyle={{
    backgroundColor: '#0f172a', // dark background
    border: 'none',
    borderRadius: '12px'
  }}
  labelStyle={{ color: '#94a3b8' }}
  itemStyle={{ color: '#e2e8f0' }}
  cursor={{ fill: 'transparent' }} 
/>
                <Bar dataKey="count" fill="#a855f7" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SparkCard>

        {/* Attendance Status Chart */}
        <SparkCard className="p-8">
          <h3 className="font-bold text-white text-lg mb-6">Daily Attendance Status</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart barSize={28} data={[
                { status: 'Present', count: Object.values(attendanceStatus).filter(s => s === 'Present').length },
                { status: 'WFH', count: Object.values(attendanceStatus).filter(s => s === 'WFH').length },
                { status: 'Leave', count: Object.values(attendanceStatus).filter(s => s === 'On Leave').length }
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                <XAxis dataKey="status" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis hide />
                <Tooltip
  contentStyle={{
    backgroundColor: '#0f172a',
    border: 'none',
    borderRadius: '12px'
  }}
  labelStyle={{ color: '#94a3b8' }}
  itemStyle={{ color: '#e2e8f0' }}
  cursor={{ fill: 'transparent' }} 
/>
                <Bar dataKey="count" fill="#06b6d4" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SparkCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SparkCard className="p-8">
          <h3 className="font-bold text-white text-lg mb-6">Leave Requests</h3>
          <div className="space-y-4">
            {requests.map(req => (
              <div key={req.id} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                <div><p className="text-sm font-bold">{req.name}</p><p className="text-[10px] text-cyan-400 font-black uppercase">{req.reason} • {req.date}</p></div>
                <div className="flex gap-2">
                  <button onClick={() => setRequests(requests.filter(r => r.id !== req.id))} className="p-2 bg-emerald-500/20 text-emerald-500 rounded-lg hover:bg-emerald-500 transition-all"><Check size={16} /></button>
                  <button onClick={() => setRequests(requests.filter(r => r.id !== req.id))} className="p-2 bg-rose-500/20 text-rose-500 rounded-lg hover:bg-rose-500 transition-all"><XCircle size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </SparkCard>

        <SparkCard className="p-8">
          <h3 className="font-bold text-white text-lg mb-6">WFH Requests</h3>
          <div className="space-y-4">
            {wfhRequests.map(req => (
              <div key={req.id} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                <div><p className="text-sm font-bold">{req.name}</p><p className="text-[10px] text-yellow-400 font-black uppercase">{req.reason} • {req.date}</p></div>
                <div className="flex gap-2">
                  <button onClick={() => setWfhRequests(wfhRequests.filter(r => r.id !== req.id))} className="p-2 bg-emerald-500/20 text-emerald-500 rounded-lg hover:bg-emerald-500 transition-all"><Check size={16} /></button>
                  <button onClick={() => setWfhRequests(wfhRequests.filter(r => r.id !== req.id))} className="p-2 bg-rose-500/20 text-rose-500 rounded-lg hover:bg-rose-500 transition-all"><XCircle size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </SparkCard>

        {/* MVP Employees Section */}
        <SparkCard className="p-8">
          <h3 className="font-bold text-white text-lg mb-6">MVP Employees</h3>
          <div className="space-y-4">
            {employees.filter(e => e.isMVP).map(emp => (
              <div key={emp.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-500/10 to-transparent rounded-2xl border border-purple-500/20">
                <div className="flex items-center gap-3">
                  <Star size={20} className="text-yellow-400 fill-yellow-400" />
                  <div>
                    <p className="text-sm font-bold">{emp.name}</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black">{emp.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-[10px] font-black rounded-full uppercase">MVP</span>
                </div>
              </div>
            ))}
          </div>
        </SparkCard>
      </div>

      {/* Quick Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SparkCard className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen size={20} className="text-amber-400" />
            <h4 className="font-bold text-white">Training Programs</h4>
          </div>
          <p className="text-3xl font-black text-white">{trainings.length}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Active Courses</p>
        </SparkCard>
        <SparkCard className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Calendar size={20} className="text-cyan-400" />
            <h4 className="font-bold text-white">Leave Pending</h4>
          </div>
          <p className="text-3xl font-black text-white">{leaveData.filter(l => l.status === 'Pending').length}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Approvals Needed</p>
        </SparkCard>
        <SparkCard className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Users size={20} className="text-purple-400" />
            <h4 className="font-bold text-white">Open Positions</h4>
          </div>
          <p className="text-3xl font-black text-white">{jobs.length}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Active Openings</p>
        </SparkCard>
      </div>

      {/* Additional HR Features */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payroll Summary */}
        <SparkCard className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <BadgeIndianRupee size={20} className="text-green-400" />
            <h3 className="font-bold text-white text-lg">Payroll Summary</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-400">Total Payroll</span>
              <span className="text-lg font-bold text-green-400">₹{employees.reduce((sum, emp) => sum + emp.salary, 0).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-400">Avg Salary</span>
              <span className="text-lg font-bold text-cyan-400">₹{Math.round(employees.reduce((sum, emp) => sum + emp.salary, 0) / employees.length).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-400">Pending Payslips</span>
              <span className="text-lg font-bold text-yellow-400">{generatedPayslips.length}</span>
            </div>
          </div>
        </SparkCard>

        {/* Employee Turnover */}
        <SparkCard className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp size={20} className="text-red-400" />
            <h3 className="font-bold text-white text-lg">Employee Turnover</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-400">This Quarter</span>
              <span className="text-lg font-bold text-red-400">2</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-400">Retention Rate</span>
              <span className="text-lg font-bold text-green-400">96%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-400">New Hires</span>
              <span className="text-lg font-bold text-blue-400">3</span>
            </div>
          </div>
        </SparkCard>

        {/* Recruitment Pipeline */}
        <SparkCard className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <UserPlus size={20} className="text-blue-400" />
            <h3 className="font-bold text-white text-lg">Recruitment Pipeline</h3>
          </div>
          <div className="space-y-4">
            {jobs.map(job => (
              <div key={job.id} className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                <div>
                  <p className="text-sm font-bold text-white">{job.title}</p>
                  <p className="text-xs text-slate-400">{job.dept} • {job.applicants} applicants</p>
                </div>
                <span className={`px-2 py-1 text-xs font-bold uppercase rounded-full ${
                  job.status === 'Open' ? 'bg-green-500/20 text-green-400' :
                  job.status === 'Urgent' ? 'bg-red-500/20 text-red-400' :
                  'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {job.status}
                </span>
              </div>
            ))}
          </div>
        </SparkCard>
      </div>
    </div>
  );

  // ... (renderReports, renderPolicies, and main return structure remains same, 
  // just include the new activeTab features in the main return)

  const renderReports = () => (
    <div className="space-y-6 animate-in zoom-in-95">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black">Report Vault</h2>
        <button onClick={() => setIsAddingReport(!isAddingReport)} className="bg-purple-500 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase flex items-center gap-2 transition-all hover:scale-105">
          {isAddingReport ? <X size={16} /> : <Plus size={16} />} {isAddingReport ? 'Cancel' : 'Add Report'}
        </button>
      </div>

      {isAddingReport && (
        <SparkCard className="p-8 animate-in slide-in-from-top-2">
          <form onSubmit={handleAddReport} className="flex gap-4">
            <input required placeholder="Enter PDF filename (without .pdf)" className="flex-1 p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-purple-500 text-white" value={reportForm.name} onChange={e => setReportForm({ name: e.target.value })} />
            <button type="submit" className="bg-white text-black px-8 rounded-2xl font-black uppercase text-[10px]">Upload to Vault</button>
          </form>
        </SparkCard>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <SparkCard className="p-8">
          <h4 className="font-bold mb-6 text-slate-400 text-xs uppercase tracking-widest">Performance Analytics</h4>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart barSize={28} data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis hide />
                <Tooltip
  contentStyle={{
    backgroundColor: '#0f172a', // dark background
    border: 'none',
    borderRadius: '12px'
  }}
  labelStyle={{ color: '#94a3b8' }}
  itemStyle={{ color: '#e2e8f0' }}
  cursor={{ fill: 'transparent' }} 
/>
                <Bar dataKey="rating" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SparkCard>
        <SparkCard className="p-8 space-y-4">
          <h4 className="font-bold mb-2 text-slate-400 text-xs uppercase tracking-widest">Recent Files</h4>
          {reports.map(file => (
            <div key={file} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3"><FileBarChart size={18} className="text-purple-400" /><span className="text-sm font-medium">{file}</span></div>
              <Download size={16} className="text-slate-500 cursor-pointer hover:text-white" />
            </div>
          ))}
        </SparkCard>
      </div>
    </div>
  );

  const renderPolicies = () => (
    <div className="space-y-6 animate-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search policies..." className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-3xl outline-none focus:border-purple-500 text-white" />
        </div>
        <button onClick={() => setIsAddingPolicy(!isAddingPolicy)} className="bg-cyan-500 text-black px-6 py-3 rounded-2xl font-black text-xs uppercase flex items-center gap-2 transition-all hover:scale-105 ml-4">
          {isAddingPolicy ? <X size={16} /> : <Plus size={16} />} {isAddingPolicy ? 'Cancel' : 'New Policy'}
        </button>
      </div>

      {isAddingPolicy && (
        <SparkCard className="p-8 animate-in slide-in-from-top-2">
          <form onSubmit={handleAddPolicy} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                required
                placeholder="Policy Title"
                className="p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-cyan-500 text-white"
                value={policyForm.title}
                onChange={e => setPolicyForm({ ...policyForm, title: e.target.value })}
              />
              <select
                className="p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-cyan-500 text-white"
                value={policyForm.type}
                onChange={e => setPolicyForm({ ...policyForm, type: e.target.value as 'text' | 'pdf' })}
              >
                <option value="text">Text Content</option>
                <option value="pdf">PDF Document</option>
              </select>
            </div>
            <textarea
              required
              placeholder={policyForm.type === 'text' ? "Enter policy content..." : "Enter PDF URL or content..."}
              className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-cyan-500 text-white h-32 resize-none"
              value={policyForm.content}
              onChange={e => setPolicyForm({ ...policyForm, content: e.target.value })}
            />
            <button type="submit" className="bg-cyan-500 text-black px-8 py-3 rounded-2xl font-black uppercase text-xs">Add Policy</button>
          </form>
        </SparkCard>
      )}

      {/* Policy Content Modal */}
      {selectedPolicy && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <SparkCard className="max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400">
                    {selectedPolicy.type === 'pdf' ? <FileText size={24} /> : <ShieldCheck size={24} />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{selectedPolicy.title}</h3>
                    <p className="text-sm text-slate-400">Last updated: {selectedPolicy.lastUpdated}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPolicy(null)}
                  className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
                >
                  <X size={20} className="text-white" />
                </button>
              </div>

              <div className="bg-white/5 rounded-2xl p-6 max-h-96 overflow-y-auto">
                {selectedPolicy.type === 'text' ? (
                  <div className="text-white whitespace-pre-wrap">{selectedPolicy.content}</div>
                ) : (
                  <div className="text-center">
                    <FileText size={48} className="text-purple-400 mx-auto mb-4" />
                    <p className="text-white mb-4">PDF Document</p>
                    <a
                      href={selectedPolicy.content}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-purple-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-purple-600 transition-colors inline-flex items-center gap-2"
                    >
                      <Eye size={16} /> View PDF
                    </a>
                  </div>
                )}
              </div>
            </div>
          </SparkCard>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {policies.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase())).map(policy => (
          <SparkCard key={policy.id} className="p-6 cursor-pointer hover:scale-105 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div
                className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400 group-hover:bg-purple-500/30 transition-colors"
                onClick={() => setSelectedPolicy(policy)}
              >
                {policy.type === 'pdf' ? <FileText size={20} /> : <ShieldCheck size={20} />}
              </div>
              <button
                onClick={() => setPolicies(policies.filter(p => p.id !== policy.id))}
                className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/40 hover:text-red-300 transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={14} />
              </button>
            </div>
            <h5 className="font-bold text-white mb-2 cursor-pointer" onClick={() => setSelectedPolicy(policy)}>{policy.title}</h5>
            <div className="flex justify-between items-center">
              <span className={`px-2 py-1 text-xs font-bold rounded-full uppercase ${
                policy.type === 'pdf' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
              }`}>
                {policy.type}
              </span>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Updated: {policy.lastUpdated}</p>
            </div>
          </SparkCard>
        ))}
      </div>
    </div>
  );

  const renderTraining = () => (
    <div className="space-y-6 animate-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black">Training & Development</h2>
        <button onClick={() => setIsAddingTraining(!isAddingTraining)} className="bg-amber-500 text-black px-6 py-3 rounded-2xl font-black text-xs uppercase flex items-center gap-2 transition-all hover:scale-105">
          {isAddingTraining ? <X size={16} /> : <Plus size={16} />} {isAddingTraining ? 'Cancel' : 'New Course'}
        </button>
      </div>

      {isAddingTraining && (
        <SparkCard className="p-8 animate-in zoom-in-95">
          <form onSubmit={handleAddTraining} className="grid grid-cols-2 gap-4">
            <input required placeholder="Course Title" className="p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-amber-500 text-white" value={trainingForm.title} onChange={e => setTrainingForm({ ...trainingForm, title: e.target.value })} />
            <input required placeholder="Instructor Name" className="p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-amber-500 text-white" value={trainingForm.instructor} onChange={e => setTrainingForm({ ...trainingForm, instructor: e.target.value })} />
            <button type="submit" className="col-span-2 bg-white text-black p-4 rounded-2xl font-black uppercase tracking-widest text-xs">Add Course</button>
          </form>
        </SparkCard>
      )}

      <div className="grid grid-cols-1 gap-6">
        {trainings.map(training => (
          <SparkCard key={training.id} className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-lg font-bold text-white">{training.title}</h4>
                <p className="text-amber-400 text-sm font-bold">By {training.instructor}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${training.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : training.status === 'Completed' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                {training.status}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-black text-white">{training.enrollees}</p>
                <p className="text-xs text-slate-500 uppercase font-bold">Enrolled</p>
              </div>
              <div className="w-32 bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full" style={{ width: `${training.completion}%` }}></div>
              </div>
              <span className="text-white font-black">{training.completion}%</span>
            </div>
          </SparkCard>
        ))}
      </div>
    </div>
  );


  const renderLeave = () => (
    <div className="space-y-6 animate-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black">Leave Management System</h2>
        <p className="text-xs text-slate-500 uppercase font-bold">Total Requests: {leaveData.length}</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <SparkCard className="p-6 border-l-4 border-yellow-500">
          <p className="text-3xl font-black text-yellow-400">{leaveData.filter(l => l.status === 'Pending').length}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Pending</p>
          <p className="text-xs text-slate-400 mt-1">Awaiting approval</p>
        </SparkCard>
        <SparkCard className="p-6 border-l-4 border-emerald-500">
          <p className="text-3xl font-black text-emerald-400">{leaveData.filter(l => l.status === 'Approved').length}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Approved</p>
          <p className="text-xs text-slate-400 mt-1">Confirmed</p>
        </SparkCard>
        <SparkCard className="p-6 border-l-4 border-rose-500">
          <p className="text-3xl font-black text-rose-400">{leaveData.filter(l => l.status === 'Rejected').length}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Rejected</p>
          <p className="text-xs text-slate-400 mt-1">Not approved</p>
        </SparkCard>
        <SparkCard className="p-6 border-l-4 border-purple-500">
          <p className="text-3xl font-black text-purple-400">{leaveData.reduce((sum, l) => sum + l.days, 0)}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Total Days</p>
          <p className="text-xs text-slate-400 mt-1">All requests</p>
        </SparkCard>
      </div>

      <SparkCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-[10px] uppercase font-black tracking-widest sticky top-0">
              <tr>
                <th className="px-8 py-5">Employee</th>
                <th className="px-8 py-5">Leave Type</th>
                <th className="px-8 py-5">Duration</th>
                <th className="px-8 py-5">Start Date</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leaveData.map(leave => (
                <tr key={leave.id} className="hover:bg-white/5 transition-colors group/row">
                  <td className="px-8 py-5">
                    <div>
                      <p className="font-bold text-white">{leave.employee}</p>
                      <p className="text-[10px] text-slate-500">Request ID: #L{leave.id}</p>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      {leave.type === 'Casual' && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                      {leave.type === 'Sick' && <div className="w-2 h-2 bg-red-500 rounded-full"></div>}
                      {leave.type === 'Annual' && <div className="w-2 h-2 bg-purple-500 rounded-full"></div>}
                      <span className="text-white font-semibold">{leave.type}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-white/5 rounded-full text-white font-bold">{leave.days} day{leave.days > 1 ? 's' : ''}</span>
                  </td>
                  <td className="px-8 py-5 text-slate-400">{leave.startDate}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      leave.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                      leave.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-400' :
                      'bg-rose-500/20 text-rose-400'
                    }`}>
                      {leave.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    {leave.status === 'Pending' ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => approveLeave(leave.id)}
                          className="flex items-center gap-1 px-3 py-2 bg-emerald-500/20 text-emerald-500 rounded-lg hover:bg-emerald-500 hover:text-white transition-all font-bold text-[10px] uppercase"
                        >
                          <Check size={14} /> Approve
                        </button>
                        <button
                          onClick={() => rejectLeave(leave.id)}
                          className="flex items-center gap-1 px-3 py-2 bg-rose-500/20 text-rose-500 rounded-lg hover:bg-rose-500 hover:text-white transition-all font-bold text-[10px] uppercase"
                        >
                          <X size={14} /> Reject
                        </button>
                      </div>
                    ) : leave.status === 'Approved' ? (
                      <div className="flex items-center gap-1 px-3 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-bold uppercase">
                        <CheckCircle2 size={14} /> Approved
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 px-3 py-2 bg-rose-500/20 text-rose-400 rounded-lg text-[10px] font-bold uppercase">
                        <XCircle size={14} /> Rejected
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SparkCard>
    </div>
  );


  const renderAttendance = () => (
    <div className="space-y-6 animate-in slide-in-from-bottom-4">
      <h2 className="text-2xl font-black mb-6">Daily Attendance Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SparkCard className="p-6 text-center border-l-4 border-emerald-500">
          <p className="text-3xl font-black text-emerald-400">{Object.values(attendanceStatus).filter(s => s === 'Present').length}</p>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mt-2">Present</p>
          <p className="text-xs text-slate-400 mt-1">In office today</p>
        </SparkCard>
        <SparkCard className="p-6 text-center border-l-4 border-cyan-500">
          <p className="text-3xl font-black text-cyan-400">{Object.values(attendanceStatus).filter(s => s === 'WFH').length}</p>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mt-2">Work From Home</p>
          <p className="text-xs text-slate-400 mt-1">Remote working</p>
        </SparkCard>
        <SparkCard className="p-6 text-center border-l-4 border-rose-500">
          <p className="text-3xl font-black text-rose-400">{Object.values(attendanceStatus).filter(s => s === 'On Leave').length}</p>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mt-2">On Leave</p>
          <p className="text-xs text-slate-400 mt-1">Approved leave</p>
        </SparkCard>
        <SparkCard className="p-6 text-center border-l-4 border-orange-500">
          <p className="text-3xl font-black text-orange-400">{Object.values(attendanceStatus).filter(s => s === 'Absent').length}</p>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mt-2">Absent</p>
          <p className="text-xs text-slate-400 mt-1">No approval</p>
        </SparkCard>
      </div>

      <SparkCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-[10px] uppercase font-black tracking-widest sticky top-0">
              <tr>
                <th className="px-8 py-5">Employee Name</th>
                <th className="px-8 py-5">Department</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5">Check-in Time</th>
                <th className="px-8 py-5">Location</th>
                <th className="px-8 py-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {employees.map(emp => (
                <tr key={emp.id} className="hover:bg-white/5 transition-all group/row">
                  <td className="px-8 py-5">
                    <div>
                      <p className="font-bold text-white">{emp.name}</p>
                      <p className="text-[10px] text-slate-500">ID: #{emp.id}</p>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-slate-400">{emp.dept}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      attendanceStatus[emp.id] === 'Present' ? 'bg-emerald-500/20 text-emerald-400' :
                      attendanceStatus[emp.id] === 'WFH' ? 'bg-cyan-500/20 text-cyan-400' :
                      attendanceStatus[emp.id] === 'On Leave' ? 'bg-rose-500/20 text-rose-400' :
                      'bg-orange-500/20 text-orange-400'
                    }`}>
                      {attendanceStatus[emp.id]}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-slate-400">
                    {attendanceStatus[emp.id] === 'Present' || attendanceStatus[emp.id] === 'WFH' ? '09:15 AM' : 'N/A'}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-1 text-slate-400 text-xs">
                      {attendanceStatus[emp.id] === 'Present' ? (
                        <>
                          <MapPin size={14} className="text-emerald-400" /> Office - Floor 4
                        </>
                      ) : attendanceStatus[emp.id] === 'WFH' ? (
                        <>
                          <Smile size={14} className="text-cyan-400" /> Remote
                        </>
                      ) : (
                        <>
                          <Calendar size={14} className="text-rose-400" /> On Leave
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setAttendanceStatus(prev => ({ ...prev, [emp.id]: 'Present' }))}
                        className={`px-2 py-1 rounded text-[10px] font-bold uppercase transition-all ${
                          attendanceStatus[emp.id] === 'Present'
                            ? 'bg-emerald-500 text-white'
                            : 'bg-white/5 text-slate-400 hover:bg-emerald-500/20'
                        }`}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => setAttendanceStatus(prev => ({ ...prev, [emp.id]: 'WFH' }))}
                        className={`px-2 py-1 rounded text-[10px] font-bold uppercase transition-all ${
                          attendanceStatus[emp.id] === 'WFH'
                            ? 'bg-cyan-500 text-white'
                            : 'bg-white/5 text-slate-400 hover:bg-cyan-500/20'
                        }`}
                      >
                        WFH
                      </button>
                      <button
                        onClick={() => setAttendanceStatus(prev => ({ ...prev, [emp.id]: 'On Leave' }))}
                        className={`px-2 py-1 rounded text-[10px] font-bold uppercase transition-all ${
                          attendanceStatus[emp.id] === 'On Leave'
                            ? 'bg-rose-500 text-white'
                            : 'bg-white/5 text-slate-400 hover:bg-rose-500/20'
                        }`}
                      >
                        Leave
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SparkCard>
    </div>
  );
  
  const renderPayroll = () => (
    <div className="space-y-6 animate-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black">Payroll Management</h2>
        <button onClick={() => setIsGenerating(true)} className="bg-green-500 text-black px-6 py-3 rounded-2xl font-black text-xs uppercase flex items-center gap-2 transition-all hover:scale-105">
          <Zap size={16} /> Generate Payroll
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <SparkCard className="p-6 border-l-4 border-green-500">
          <p className="text-3xl font-black text-green-400">₹{employees.reduce((sum, emp) => sum + emp.salary, 0).toLocaleString()}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Total Payroll</p>
          <p className="text-xs text-slate-400 mt-1">This month</p>
        </SparkCard>
        <SparkCard className="p-6 border-l-4 border-blue-500">
          <p className="text-3xl font-black text-blue-400">{employees.length}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Employees</p>
          <p className="text-xs text-slate-400 mt-1">Active payroll</p>
        </SparkCard>
        <SparkCard className="p-6 border-l-4 border-purple-500">
          <p className="text-3xl font-black text-purple-400">{generatedPayslips.length}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Generated</p>
          <p className="text-xs text-slate-400 mt-1">This month</p>
        </SparkCard>
        <SparkCard className="p-6 border-l-4 border-cyan-500">
          <p className="text-3xl font-black text-cyan-400">₹{Math.round(employees.reduce((sum, emp) => sum + emp.salary, 0) / employees.length).toLocaleString()}</p>
          <p className="text-xs text-slate-500 uppercase font-bold mt-2">Avg Salary</p>
          <p className="text-xs text-slate-400 mt-1">Per employee</p>
        </SparkCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SparkCard className="p-8">
          <h3 className="font-bold text-white text-lg mb-6">Bulk Payroll Processing</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
              <div>
                <p className="text-sm font-bold">April 2026 Payroll</p>
                <p className="text-xs text-slate-400">Due: May 1, 2026</p>
              </div>
              <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500 transition-all font-bold text-xs uppercase">
                Process
              </button>
            </div>
            <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
              <div>
                <p className="text-sm font-bold">Tax Calculations</p>
                <p className="text-xs text-slate-400">Auto-calculated for all employees</p>
              </div>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs font-bold rounded-full uppercase">Ready</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
              <div>
                <p className="text-sm font-bold">Deductions Applied</p>
                <p className="text-xs text-slate-400">PF, Insurance, Professional Tax</p>
              </div>
              <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-xs font-bold rounded-full uppercase">Applied</span>
            </div>
          </div>
        </SparkCard>

        <SparkCard className="p-8">
          <h3 className="font-bold text-white text-lg mb-6">Recent Payslips</h3>
          <div className="space-y-4">
            {generatedPayslips.map(payslip => (
              <div key={payslip.id} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/5">
                <div>
                  <p className="text-sm font-bold">{payslip.name}</p>
                  <p className="text-xs text-cyan-400 font-black uppercase">{payslip.month} • ₹{payslip.amount.toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-blue-500/20 text-blue-500 rounded-lg hover:bg-blue-500 transition-all">
                    <Eye size={16} />
                  </button>
                  <button className="p-2 bg-green-500/20 text-green-500 rounded-lg hover:bg-green-500 transition-all">
                    <Download size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </SparkCard>
      </div>

      <SparkCard className="p-8">
        <h3 className="font-bold text-white text-lg mb-6">Employee Salary Overview</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-[10px] uppercase font-black tracking-widest">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Base Salary</th>
                <th className="px-6 py-4">Deductions</th>
                <th className="px-6 py-4">Net Pay</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {employees.map(emp => {
                const deductions = Math.round(emp.salary * 0.12); // 12% deductions
                const netPay = emp.salary - deductions;
                return (
                  <tr key={emp.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-white">{emp.name}</p>
                        <p className="text-[10px] text-slate-500">ID: #{emp.id}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-400">{emp.dept}</td>
                    <td className="px-6 py-4 text-green-400 font-bold">₹{emp.salary.toLocaleString()}</td>
                    <td className="px-6 py-4 text-red-400 font-bold">₹{deductions.toLocaleString()}</td>
                    <td className="px-6 py-4 text-cyan-400 font-bold">₹{netPay.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 text-[10px] font-black rounded-full uppercase">Processed</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 bg-blue-500/20 text-blue-500 rounded-lg hover:bg-blue-500 transition-all">
                          <Eye size={14} />
                        </button>
                        <button className="p-2 bg-green-500/20 text-green-500 rounded-lg hover:bg-green-500 transition-all">
                          <Download size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SparkCard>
    </div>
  );

  const renderEmployees = () => (
    <div className="space-y-6 animate-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input value={staffSearch} onChange={(e) => setStaffSearch(e.target.value)} placeholder="Search employees..." className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 rounded-3xl outline-none focus:border-purple-500 text-white" />
        </div>
        <button onClick={() => setIsAdding(!isAdding)} className="bg-gradient-to-r from-purple-600 to-cyan-500 text-white px-6 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all flex items-center gap-2 shadow-lg shadow-purple-500/20 ml-4">
          {isAdding ? <X size={20} /> : <Plus size={20} />} {isAdding ? 'Cancel' : 'Add Employee'}
        </button>
      </div>
      {isAdding && (
        <SparkCard className="p-8 animate-in zoom-in-95">
          <form onSubmit={handleSaveEmployee} className="grid grid-cols-2 gap-4">
            <input required placeholder="Full Name" className="p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-purple-500 text-white" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            <input required placeholder="Role" className="p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-purple-500 text-white" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} />
            <input required placeholder="Department" className="p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-purple-500 text-white" value={formData.dept} onChange={e => setFormData({...formData, dept: e.target.value})} />
            <input required placeholder="Salary" type="number" className="p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-purple-500 text-white" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} />
            <button type="submit" className="col-span-2 bg-gradient-to-r from-purple-600 to-cyan-500 text-white py-3 rounded-2xl font-black uppercase text-xs">Add Employee</button>
          </form>
        </SparkCard>
      )}
      <SparkCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-[10px] uppercase font-black tracking-widest sticky top-0">
              <tr>
                <th className="px-8 py-5">Employee Name</th>
                <th className="px-8 py-5">Role</th>
                <th className="px-8 py-5">Department</th>
                <th className="px-8 py-5">Salary</th>
                <th className="px-8 py-5">Join Date</th>
                <th className="px-8 py-5">MVP</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {employees.filter(emp => emp.name.toLowerCase().includes(staffSearch.toLowerCase())).map(emp => (
                <tr key={emp.id} className="hover:bg-white/5 transition-colors group/row">
                  <td className="px-8 py-5">
                    <div>
                      <p className="font-bold text-white">{emp.name}</p>
                      <p className="text-[10px] text-slate-500">ID: #{emp.id}</p>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-slate-400">{emp.role}</td>
                  <td className="px-8 py-5 text-slate-400">{emp.dept}</td>
                  <td className="px-8 py-5 text-green-400 font-bold">₹{emp.salary.toLocaleString()}</td>
                  <td className="px-8 py-5 text-slate-400">{emp.joinDate}</td>
                  <td className="px-8 py-5">
                    <button
                      onClick={() => setEmployees(employees.map(e => 
                        e.id === emp.id ? { ...e, isMVP: !e.isMVP } : e
                      ))}
                      className="transition-all hover:scale-125"
                      title={emp.isMVP ? 'Click to remove MVP' : 'Click to make MVP'}
                    >
                      <Star size={18} className={emp.isMVP ? 'fill-yellow-400 text-yellow-400' : 'text-slate-500'} />
                    </button>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      emp.isMVP ? 'bg-purple-500/20 text-purple-400' : 'bg-slate-500/20 text-slate-400'
                    }`}>
                      {emp.isMVP ? 'MVP' : 'Active'}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEditEmployee(emp)}
                        className="flex items-center gap-1 px-3 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-all font-bold text-[10px] uppercase"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setEmployees(employees.filter(e => e.id !== emp.id))}
                        className="flex items-center gap-1 px-3 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all font-bold text-[10px] uppercase"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SparkCard>
    </div>
  );

  const renderRecruitment = () => (
    <div className="space-y-6 animate-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black">Active Pipelines</h2>
        <button className="bg-blue-500 text-white px-6 py-3 rounded-2xl font-black uppercase text-xs flex items-center gap-2">
          <Plus size={16} /> New Job Posting
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map(job => (
          <SparkCard key={job.id} className="p-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-white text-lg">{job.title}</h3>
                <p className="text-cyan-400 text-sm">{job.dept} Department</p>
              </div>
              <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full ${
                job.status === 'Open' ? 'bg-green-500/20 text-green-400' :
                job.status === 'Urgent' ? 'bg-red-500/20 text-red-400' :
                'bg-yellow-500/20 text-yellow-400'
              }`}>
                {job.status}
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Applicants:</span>
                <span className="text-white font-bold">{job.applicants}</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div className="bg-cyan-500 h-2 rounded-full" style={{ width: `${Math.min(job.applicants / 10 * 100, 100)}%` }}></div>
              </div>
            </div>
          </SparkCard>
        ))}
      </div>
    </div>
  );

  const renderOrganization = () => (
    <div className="space-y-6 animate-in slide-in-from-bottom-4">
      <h2 className="text-2xl font-black">Organization Structure</h2>
      <div className="grid grid-cols-1 gap-6">
        {['Tech', 'Design', 'Admin'].map(dept => (
          <SparkCard key={dept} className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <Network size={24} className="text-cyan-400" />
              <h3 className="text-xl font-bold text-white">{dept} Department</h3>
            </div>
            <div className="space-y-3">
              {employees.filter(e => e.dept === dept).map(emp => (
                <div key={emp.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div>
                    <p className="font-bold text-white">{emp.name}</p>
                    <p className="text-xs text-slate-500">{emp.role}</p>
                  </div>
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded-full font-bold">Senior</span>
                </div>
              ))}
            </div>
          </SparkCard>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-[#0a0c14] text-slate-200 overflow-hidden font-sans relative p-4">
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Announcement Modal */}
      {isAnnouncementModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[999]">
          <SparkCard className="p-8 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-white">Create Announcement</h2>
              <button onClick={() => setIsAnnouncementModalOpen(false)} className="text-slate-400 hover:text-white">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); handleAddAnnouncement(); }} className="space-y-4">
              <input
                type="text"
                placeholder="Announcement Title"
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-purple-500 text-white placeholder-slate-500"
                value={announcementForm.title}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })}
                required
              />
              <select
                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-purple-500 text-white"
                value={announcementForm.tag}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, tag: e.target.value })}
              >
                <option value="">Select Category</option>
                <option value="Event">Event</option>
                <option value="Update">Update</option>
                <option value="General">General</option>
                <option value="Alert">Alert</option>
                <option value="Holiday">Holiday</option>
              </select>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAnnouncementModalOpen(false)}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white font-bold uppercase hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-purple-600 rounded-2xl text-white font-bold uppercase hover:bg-purple-700 transition-colors"
                >
                  Publish
                </button>
              </div>
            </form>
          </SparkCard>
        </div>
      )}

      {/* Atmospheric Background Layers */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[150px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />
      
      <aside className="h-full py-4 z-50 group">
        <div className="h-full w-20 group-hover:w-64 bg-white/5 backdrop-blur-2xl border border-white/10 flex flex-col py-8 rounded-[4rem] transition-all duration-500 ease-in-out overflow-hidden">
          <div className="px-4 mb-12 flex items-center">
            <div className="min-w-[48px] w-12 h-12 bg-gradient-to-tr from-purple-500 to-cyan-400 rounded-2xl flex items-center justify-center font-black">HR</div>
            <span className="ml-4 font-black text-xl tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity uppercase text-white">System</span>
          </div>
          <nav className="flex flex-col gap-4 flex-1 w-full px-4 overflow-y-auto hide-scrollbar">
            <SidebarIcon icon={<TrendingUp size={20} />} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
            <SidebarIcon icon={<Users size={20} />} label="Employees" active={activeTab === 'Employees'} onClick={() => setActiveTab('Employees')} />
            <SidebarIcon icon={<ClipboardList size={20} />} label="Attendance" active={activeTab === 'Attendance'} onClick={() => setActiveTab('Attendance')} />
            <SidebarIcon icon={<Calendar size={20} />} label="Leave" active={activeTab === 'Leave'} onClick={() => setActiveTab('Leave')} />
            <SidebarIcon icon={<FileText size={20} />} label="Payroll" active={activeTab === 'Payroll'} onClick={() => setActiveTab('Payroll')} />
            <SidebarIcon icon={<UserPlus size={20} />} label="Recruitment" active={activeTab === 'Recruitment'} onClick={() => setActiveTab('Recruitment')} />
            <SidebarIcon icon={<BookOpen size={20} />} label="Training" active={activeTab === 'Training'} onClick={() => setActiveTab('Training')} />
            <SidebarIcon icon={<FileBarChart size={20} />} label="Reports" active={activeTab === 'Reports'} onClick={() => setActiveTab('Reports')} />
            <SidebarIcon icon={<Network size={20} />} label="Organization" active={activeTab === 'Organization'} onClick={() => setActiveTab('Organization')} />
            <SidebarIcon icon={<FileText size={20} />} label="Policies" active={activeTab === 'Policies'} onClick={() => setActiveTab('Policies')} />
          </nav>
          <div className="px-4 mt-auto">
            <SidebarIcon icon={<LogOut size={20}/>} label="Sign Out" isLogout onClick={handleLogout} />
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col relative z-10 overflow-hidden ml-4">
        <header className="h-20 px-8 flex justify-between items-center bg-white/5 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 mb-6">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-white uppercase tracking-tighter">{activeTab}</h1>
            {activeTab === 'Employees' && (
              <div className="relative ml-4">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  value={staffSearch}
                  onChange={(e) => setStaffSearch(e.target.value)}
                  placeholder="Quick search..." 
                  className="bg-white/5 border border-white/10 rounded-full py-2 pl-9 pr-4 text-xs outline-none focus:border-cyan-500 transition-all w-48 focus:w-64 text-white" 
                />
              </div>
            )}
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 bg-white/5 p-1 pr-4 rounded-full border border-white/10">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center font-bold text-[10px] text-white">SD</div>
              <p className="text-[10px] font-black text-white uppercase">System Admin</p>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto hide-scrollbar">
          {activeTab === 'Dashboard' && renderDashboard()}
          {activeTab === 'Employees' && renderEmployees()}
          {activeTab === 'Attendance' && renderAttendance()}
          {activeTab === 'Leave' && renderLeave()}
          {activeTab === 'Payroll' && renderPayroll()}
          {activeTab === 'Recruitment' && renderRecruitment()}
          {activeTab === 'Training' && renderTraining()}
          {activeTab === 'Reports' && renderReports()}
          {activeTab === 'Organization' && renderOrganization()}
          {activeTab === 'Policies' && renderPolicies()}

        </div>
      </main>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const SidebarIcon: React.FC<SidebarIconProps> = ({ icon, label, active, onClick, isLogout }) => (
  <button onClick={onClick} className={`relative flex items-center w-full h-12 rounded-2xl transition-all duration-300 group/item ${active ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-500 hover:bg-white/5 hover:text-white'} ${isLogout ? 'hover:text-rose-400 hover:bg-rose-500/10' : ''}`}>
    <div className="min-w-[48px] flex items-center justify-center">{icon}</div><span className="ml-2 font-black text-[10px] uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">{label}</span>
    {active && <div className="absolute left-0 w-1 h-6 bg-cyan-500 rounded-r-full shadow-[0_0_10px_cyan]" />}
  </button>
);

const StatCard: React.FC<StatCardProps> = ({ icon, value, label, color }) => (
  <div className="bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10 flex items-center gap-6 hover:-translate-y-2 transition-all group relative overflow-hidden">
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 border border-cyan-500/20 rounded-[inherit]" />
    <div className={`w-16 h-16 rounded-3xl flex items-center justify-center bg-white/5 border border-white/5 shadow-inner ${color}`}>{icon}</div>
    <div className="text-left"><h2 className="text-3xl font-black text-white tracking-tighter group-hover:scale-105 transition-transform">{value}</h2><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</p></div>
  </div>
);

export default DarkHRDashboard;