import React, { useState } from 'react';
import { SUPABASE_SQL_SCHEMA } from '../../data/supabaseSchemaSql';
import { isSupabaseConfigured } from '../../lib/supabase';
import { X, Copy, Check, Database, Server, Key, Layers, Terminal } from 'lucide-react';

interface SupabaseSchemaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupabaseSchemaModal: React.FC<SupabaseSchemaModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'sql' | 'schema' | 'env'>('sql');

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[85vh] bg-[#090e1a] border border-[#c59d48]/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-start">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-[#060a14]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Supabase Architecture & SQL Migrations</span>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    isSupabaseConfigured
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                      : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                  }`}
                >
                  {isSupabaseConfigured ? 'LIVE CONNECTED' : 'OFFLINE STORE READY'}
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                KWÊXA GROUP Multilingual Dynamic Content Store
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-5 py-2.5 bg-slate-900/60 border-b border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('sql')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer ${
              activeTab === 'sql'
                ? 'bg-[#c59d48]/20 text-[#fce881] border border-[#c59d48]/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>SQL Schema Migration</span>
          </button>

          <button
            onClick={() => setActiveTab('schema')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer ${
              activeTab === 'schema'
                ? 'bg-[#c59d48]/20 text-[#fce881] border border-[#c59d48]/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Database Tables (6)</span>
          </button>

          <button
            onClick={() => setActiveTab('env')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer ${
              activeTab === 'env'
                ? 'bg-[#c59d48]/20 text-[#fce881] border border-[#c59d48]/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Environment Config</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 text-slate-300 text-xs sm:text-sm font-mono">
          {activeTab === 'sql' && (
            <div>
              <div className="flex items-center justify-between mb-3 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                <span className="text-xs text-slate-300 font-sans">
                  Execute this SQL in your Supabase SQL Editor to bootstrap all tables, indexes, RLS policies and seed rows.
                </span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#c59d48] text-[#050811] font-bold text-xs hover:bg-[#e5be60] transition-colors cursor-pointer flex-shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy SQL'}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 overflow-x-auto text-[11px] leading-relaxed select-all">
                {SUPABASE_SQL_SCHEMA}
              </pre>
            </div>
          )}

          {activeTab === 'schema' && (
            <div className="space-y-4 font-sans text-xs">
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <h4 className="font-bold text-white text-sm mb-1">1. site_settings</h4>
                <p className="text-slate-400">Stores global phone, email, headquarters address, established year, and localized site metadata.</p>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <h4 className="font-bold text-white text-sm mb-1">2. statistics</h4>
                <p className="text-slate-400">Manages live counters (127+ employees, 8 divisions, 10 board members, excellence metrics).</p>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <h4 className="font-bold text-white text-sm mb-1">3. company_divisions</h4>
                <p className="text-slate-400">Stores the 8 commercial companies (Zoom Media, Kwexa Real Estate, Food, Land, Construction, Class, Mode, Cosmetics) with multilingual descriptions and emblems.</p>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <h4 className="font-bold text-white text-sm mb-1">4. departments</h4>
                <p className="text-slate-400">Maintains the 4 core departments (Administration/Finance, Import logistics, Market Research, Sales network) and checklists.</p>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <h4 className="font-bold text-white text-sm mb-1">5. leadership</h4>
                <p className="text-slate-400">CEO & Executive leadership profile information for Hawkar H. K. Rasul.</p>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <h4 className="font-bold text-white text-sm mb-1">6. contact_inquiries</h4>
                <p className="text-slate-400">Receives client messages, partnership requests, and division interest inquiries with RLS security.</p>
              </div>
            </div>
          )}

          {activeTab === 'env' && (
            <div className="space-y-4 font-sans text-xs">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <h4 className="font-bold text-white mb-2">Environment Variables</h4>
                <p className="text-slate-400 mb-3">
                  Provide your Supabase URL and anon public key in your environment to switch from offline storage to live Supabase cloud syncing:
                </p>
                <div className="font-mono bg-slate-900 p-3 rounded-lg border border-slate-800 text-slate-300 text-xs">
                  <div>VITE_SUPABASE_URL=https://your-project-id.supabase.co</div>
                  <div>VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsIn...</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#060a14] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
