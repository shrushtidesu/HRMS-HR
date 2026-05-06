import React from 'react';
import { Mail, Phone, MapPin, Briefcase, ShieldCheck, CalendarCheck } from 'lucide-react';

const HRProfile: React.FC = () => {
  return (
    <div className="p-6 lg:p-10 space-y-8">
      <div className="rounded-[2.5rem] bg-white/5 border border-white/10 p-8 shadow-2xl shadow-black/10 backdrop-blur-xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400 font-black">HR Profile</p>
            <h1 className="mt-3 text-4xl font-black text-white">Shrushti Desu</h1>
            <p className="mt-2 text-sm text-slate-400 max-w-2xl">
              HR Manager with 4 years of experience leading talent acquisition, employee engagement, and performance programs for fast-growing teams.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-4 text-center w-full max-w-sm">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-purple-500 to-cyan-400 text-3xl font-black text-white">SD</div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Department</p>
            <p className="mt-2 text-lg font-black text-white">Human Resources</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-[2.5rem] bg-white/5 border border-white/10 p-8 shadow-2xl shadow-black/10 backdrop-blur-xl">
          <h2 className="text-xl font-black text-white mb-6">Contact & Job Details</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-slate-300">
              <Mail size={18} className="text-cyan-400" />
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Email</p>
                <p className="text-sm font-semibold text-white">shrushti.desu@company.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Phone size={18} className="text-cyan-400" />
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Phone</p>
                <p className="text-sm font-semibold text-white">+91 98765 43210</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <MapPin size={18} className="text-cyan-400" />
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Location</p>
                <p className="text-sm font-semibold text-white">Mumbai, India</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Briefcase size={18} className="text-cyan-400" />
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Role</p>
                <p className="text-sm font-semibold text-white">HR Manager</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck size={18} className="text-cyan-400" />
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">HR Focus</p>
                <p className="text-sm font-semibold text-white">Talent, performance, compliance</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <CalendarCheck size={18} className="text-cyan-400" />
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Experience</p>
                <p className="text-sm font-semibold text-white">4 years</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[2.5rem] bg-white/5 border border-white/10 p-8 shadow-2xl shadow-black/10 backdrop-blur-xl">
          <h2 className="text-xl font-black text-white mb-6">Professional Summary</h2>
          <p className="text-sm leading-7 text-slate-300">
            Shrushti leads HR operations for the organization, focusing on employee experience, structured onboarding, payroll oversight, and leadership coaching. She drives people programs that improve retention and culture while ensuring the company stays compliant with policy and labor regulations.
          </p>
          <div className="mt-8 space-y-4">
            <div className="rounded-3xl bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Teams Managed</p>
              <p className="mt-2 text-sm font-semibold text-white">Talent Acquisition, People Operations, Learning & Development</p>
            </div>
            <div className="rounded-3xl bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Key Achievements</p>
              <ul className="mt-2 list-disc list-inside text-sm text-slate-300 space-y-2">
                <li>Led campus hiring for 50+ new hires in FY 2025.</li>
                <li>Reduced employee turnover by 12% through engagement programs.</li>
                <li>Implemented streamlined onboarding with digital HR workflows.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRProfile;
