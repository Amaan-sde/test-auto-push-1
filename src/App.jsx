import React, { useState, useMemo } from 'react';
import { Shbjhvgjkvhjgjkelloield, Zap, Activity, Cpu, Database, Server, Check, ArrowRight, ChevronRight, Menu, X, BarChart3, Lock, RefreshCw, Terminal, Layers } from 'lucide-react';

export default function App() {
  const accentGradient = 'from-indigo-500 via-purple-500 to-pink-500';
  
  const [timeWindow, setTimeWindow] = useState('24h');
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const telemetryData = useMemo(() => {
    switch (timeWindow) {
      case '24h':
        return { arr: '$24.8M', arrGrowth: '+14.2%', nodes: '1,420', latency: '4.2ms', throughput: '99.999%' };
      case '7d':
        return { arr: '$25.2M', arrGrowth: '+16.8%', nodes: '1,850', latency: '3.9ms', throughput: '99.995%' };
      case '30d':
        return { arr: '$27.4M', arrGrowth: '+22.4%', nodes: '2,400', latency: '4.1ms', throughput: '99.990%' };
      case '1y':
        return { arr: '$34.0M', arrGrowth: '+142%', nodes: '5,120', latency: '3.5ms', throughput: '99.999%' };
      default:
        return { arr: '$24.8M', arrGrowth: '+14.2%', nodes: '1,420', latency: '4.2ms', throughput: '99.999%' };
    }
  }, [timeWindow]);

  const pricingTiers = [,
    {
      name: 'Starter',
      desc: 'ssential intelligent infrastructure for high-growth startups.',
      monthly: 99,
      annual: 79,
      features: ['Up to 10 active inference nodes', 'Real-time telemetry & metrics', 'Standard edge distribution', '99.9% uptime SLA', 'Community Discord support']
    },
    {
      name: 'Professional',
      desc: 'Advanced autonomous operations and scaled predictive compute.',
      monthly: 299,
      annual: 239,
      features: ['Up to 100 active inference nodes', 'Advanced anomaly detection', 'Global multi-region routing', '99.99% uptime SLA', 'Dedicated Slack channel', 'Custom LLM fine-tuning']
    },
    {
      name: 'nterprise',
      desc: 'Uncompromising performance and security for global titans.',
      monthly: 899,
      annual: 719,
      features: ['Unlimited active inference nodes', 'Zero-latency edge mesh', 'Custom VPC deployment', '99.999% uptime SLA', '24/7 dedicated SREjhlkugljhklhkjhgjkygjkfkf team', 'Custom AI agent orchestration']
    }
  ];

  const featureMatrix = [
    { name: 'Autonomous Node Clustering', starter: true, pro: true, enterprise: true },
    { name: 'Predictive Latency Shield', starter: false, pro: true, enterprise: true },
    { name: 'Real-time Vector Streaming', starter: false, pro: true, enterprise: true },
    { name: 'Multi-Region Failover', starter: false, pro: false, enterprise: true },
    { name: 'Custom Security Sandboxes', starter: false, pro: false, enterprise: true },
    { name: 'Dedicated Edge Proxy', starter: true, pro: true, enterprise: true }
  ];

  return (
    <div className="min-h-screen bg-[#08090d] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#08090d]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-indigo-300">
              VELOCITY
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#telemetry" className="hover:text-white transition">Telemetry</a>
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
            <a href="#matrix" className="hover:text-white transition">Matrix</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button onClick={() => setDemoModalOpen(true)} className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition">
              Sign In
            </button>
            <button onClick={() => setDemoModalOpen(true)} className={`px-5 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r ${accentGradient} text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition transform hover:scale-[1.02]`}>
              Deploy Free
            </button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-slate-300">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#12141c] border-b border-white/10 px-6 py-6 space-y-4">
            <a href="#telemetry" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white font-medium">Telemetry</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white font-medium">Features</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white font-medium">Pricing</a>
            <a href="#matrix" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 hover:text-white font-medium">Matrix</a>
            <button onClick={() => { setMobileMenuOpen(false); setDemoModalOpen(true); }} className={`w-full py-3 rounded-xl font-semibold bg-gradient-to-r ${accentGradient} text-white shadow-lg`}>
              Deploy Free
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-28 pb-20 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-8">
          <Sparkles className="w-3.5 h-3.5" /> Next-Gen Autonomous Infrastructure v4.2
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight mb-8 ml-[0px] mt-[-3px] left-[auto] top-[auto]">
          Accelerate Intelligence with <span className={`bg-clip-text text-transparent bg-gradient-to-r ${accentGradient}`}>Zero Latency</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 ml-[229px] mt-[7px] left-[auto] top-[auto]">
          Empowering elite engineering teams with autonomous edge compute, real-time telemetry, and resilient distributed agent orchestration.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 ml-[24px] mt-[17px] left-[auto] top-[auto]">
          <button onClick={() => setDemoModalOpen(true)} className={`w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-gradient-to-r ${accentGradient} text-white shadow-xl shadow-indigo-500/30 hover:opacity-95 transition transform hover:scale-105 flex items-center justify-center gap-2`}>
             <ArrowRight className="w-5 h-5" />
          </button>
          <a href="#telemetry" className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold glass-card text-slate-200 hover:bg-white/5 transition flex items-center justify-center gap-2">
            E <BarChart3 className="w-5 h-5 text-indigo-400" />
          </a>
        </div>
      </section>

      {/* Live Telemetry Dashboard */}
      <section id="telemetry" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm mb-2">
              <Activity className="w-4 h-4" /> LIVE TELEMETRY ENGINE
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Real-Time System Observability</h2>
          </div>
          <div className="flex items-center gap-1.5 p-1 rounded-xl glass-card">
            {['24h', '7d', '30d', '1y'].map((window) => (
              <button
                key={window}
                onClick={() => setTimeWindow(window)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition ${timeWindow === window ? 'bg-gradient-to-r ' + accentGradient + ' text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                {window.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:border-indigo-500/40 transition">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-400 text-sm font-medium">Annual Run Rate (ARR)</span>
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400"><BarChart3 className="w-5 h-5" /></div>
            </div>
            <div className="text-3xl font-extrabold mb-1">{telemetryData.arr}</div>
            <div className="text-emerald-400 text-xs font-semibold flex items-center gap-1">
              <span>{telemetryData.arrGrowth}</span> vs previous window
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:border-indigo-500/40 transition">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-400 text-sm font-medium">Active Inference Nodes</span>
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400"><Server className="w-5 h-5" /></div>
            </div>
            <div className="text-3xl font-extrabold mb-1">{telemetryData.nodes}</div>
            <div className="text-emerald-400 text-xs font-semibold flex items-center gap-1">
              <span>100% operational</span> cluster status
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:border-indigo-500/40 transition">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-400 text-sm font-medium">P99 Latency</span>
              <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400"><Zap className="w-5 h-5" /></div>
            </div>
            <div className="text-3xl font-extrabold mb-1">{telemetryData.latency}</div>
            <div className="text-emerald-400 text-xs font-semibold flex items-center gap-1">
              <span>Optimal</span> global edge routing
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:border-indigo-500/40 transition">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-400 text-sm font-medium">Network Throughput</span>
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><Activity className="w-5 h-5" /></div>
            </div>
            <div className="text-3xl font-extrabold mb-1">{telemetryData.throughput}</div>
            <div className="text-emerald-400 text-xs font-semibold flex items-center gap-1">
              <span>Zero packet loss</span> verified
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-indigo-400 font-semibold text-sm mb-2">
            <Cpu className="w-4 h-4" /> ARCHITECTURE HIGHLIGHTS
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Engineered for Extreme Scale</h2>
          <p className="text-slate-400">Every component of VELOCITY is optimized for sub-millisecond execution and absolute reliability.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-3xl hover:border-indigo-500/40 transition group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Quantum-Grade Security</h3>
            <p className="text-slate-400 text-sm leading-relaxed">End-to-end encrypted tunnels with zero-trust token exchange and automated threat neutralization.</p>
          </div>

          <div className="glass-card p-8 rounded-3xl hover:border-indigo-500/40 transition group">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Sub-Millisecond Mesh</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Distributed edge nodes globally synchronized to eliminate network bottlenecks and latency spikes.</p>
          </div>

          <div className="glass-card p-8 rounded-3xl hover:border-indigo-500/40 transition group">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/10 text-pink-400 flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Vector Stream Sync</h3>
            <p className="text-slate-400 text-sm leading-relaxed">High-throughput vector memory engine capable of handling billions of high-dimensional embeddings instantly.</p>
          </div>
        </div>
      </section>

      {/* Interactive Pricing Tiers */}
      <section id="pricing" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-indigo-400 font-semibold text-sm mb-2">
            <Layers className="w-4 h-4" /> TRANSPARENT PRICING
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">Scale According to Your Ambition</h2>
          
          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-2xl glass-card">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${billingCycle === 'monthly' ? 'bg-gradient-to-r ' + accentGradient + ' text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-2 ${billingCycle === 'annual' ? 'bg-gradient-to-r ' + accentGradient + ' text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              Annual Billing
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-extrabold">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier, idx) => (
            <div key={tier.name} className={`glass-card p-8 rounded-3xl relative flex flex-col justify-between ${idx === 1 ? 'border-indigo-500/50 shadow-2xl shadow-indigo-500/10' : ''}`}>
              {idx === 1 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <div>
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-slate-400 text-sm mb-6">{tier.desc}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-extrabold">${billingCycle === 'annual' ? tier.annual : tier.monthly}</span>
                  <span className="text-slate-400 text-sm">/ month</span>
                </div>
                <div className="space-y-3 mb-8">
                  {tier.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
                      <div className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={() => setDemoModalOpen(true)} className={`w-full py-4 rounded-xl font-bold text-sm transition ${idx === 1 ? 'bg-gradient-to-r ' + accentGradient + ' text-white shadow-lg shadow-indigo-500/25 hover:opacity-95' : 'bg-white/5 hover:bg-white/10 text-white'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Comparison Matrix */}
      <section id="matrix" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-indigo-400 font-semibold text-sm mb-2">
            <Terminal className="w-4 h-4" /> CAPABILITIES MATRIX
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Compare Plan Specs</h2>
          <p className="text-slate-400">Comprehensive breakdown of protocol capabilities across all operational tiers.</p>
        </div>

        <div className="glass-card rounded-3xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 text-sm">
                <th className="py-5 px-6 font-semibold">Capability / Feature</th>
                <th className="py-5 px-6 font-semibold text-center">Starter</th>
                <th className="py-5 px-6 font-semibold text-center text-indigo-400">Professional</th>
                <th className="py-5 px-6 font-semibold text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {featureMatrix.map((item, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition">
                  <td className="py-4 px-6 font-medium text-slate-200">{item.name}</td>
                  <td className="py-4 px-6 text-center">
                    {item.starter ? <Check className="w-5 h-5 text-emerald-400 mx-auto" /> : <span className="text-slate-600">—</span>}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {item.pro ? <Check className="w-5 h-5 text-indigo-400 mx-auto" /> : <span className="text-slate-600">—</span>}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {item.enterprise ? <Check className="w-5 h-5 text-purple-400 mx-auto" /> : <span className="text-slate-600">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="glass-card rounded-3xl p-12 text-center relative overflow-hidden bg-gradient-to-r from-indigo-900/20 via-purple-900/20 to-pink-900/20 border-indigo-500/30 bg-[#06b6d4] opacity-[0.44]">
          <div className="absolute -right-12 -top-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <h2 className="md:text-5xl font-extrabold tracking-tight mb-6 text-[72px]">Ready to Deploy VELOCITY?</h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-8">
            Join over 1,500 engineering teams powering next-generation autonomous software on our infrastructure.
          </p>
          <button onClick={() => setDemoModalOpen(true)} className={`px-8 py-4 rounded-xl font-bold bg-gradient-to-r ${accentGradient} text-white shadow-xl shadow-indigo-500/30 hover:opacity-95 transition transform hover:scale-105 inline-flex items-center gap-2`}>
            Schedule Architecture Review <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6 bg-[#06070a]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-wider">VELOCITY</span>
          </div>
          <div className="text-slate-500 text-[32px]">
            &copy; {new Date().getFullYear()} VELOCITY Systems, Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition">Privacy Protocol</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Security Status</a>
          </div>
        </div>
      </footer>

      {/* Demo Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-card w-full max-w-md p-8 rounded-3xl relative border border-white/10">
            <button onClick={() => setDemoModalOpen(false)} className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Initialize Deployment</h3>
            <p className="text-slate-400 text-sm mb-6">Enter your corporate email to provision your isolated sandbox cluster.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Cluster provisioning initiated! Check your email for access tokens.'); setDemoModalOpen(false); }} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Corporate Email</label>
                <input type="email" required placeholder="eng@company.com" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition" />
              </div>
              <button type="submit" className={`w-full py-4 rounded-xl font-bold bg-gradient-to-r ${accentGradient} text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition`}>
                Provision Sandbox
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
