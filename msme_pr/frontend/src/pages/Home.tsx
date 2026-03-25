import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  TrendingUp, 
  Zap, 
  Leaf, 
  CheckCircle2, 
  Lock, 
  ArrowRight,
  Globe,
  Award,
  Users,
  BarChart3,
  RefreshCcw,
  Truck,
  Building2,
  Database,
  Search,
  MessageSquare
} from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="max-w-[1600px] space-y-24 py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
        
        <div className="relative z-10 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-bold border border-blue-100 mb-4 animate-bounce">
            <ShieldCheck size={16} />
            <span>Escrow Edge Team • MSME Control Tower v2.0</span>
          </div>
          
          <h1 className="text-6xl lg:text-7xl font-black tracking-tight text-gray-900 leading-tight">
            The Trust-First <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Supply Chain Ledger</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Escrow Edge is a real-time operational control tower that bridges the gap between 
            logistics and finance. We use smart escrow, transaction trust scoring, and 
            real-time ESG tracking to empower the next generation of MSMEs.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
            <Link 
              to="/dashboard" 
              className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-[0_10px_20px_-5px_rgba(37,99,235,0.4)] hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group"
            >
              Enter Control Tower 
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="#how-it-works"
              className="px-10 py-4 bg-white text-gray-700 border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm flex items-center justify-center gap-2"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-8 border-y border-gray-100">
        {[
          { label: 'Total Volume Locked', value: '$1.2M+', icon: <Lock className="text-blue-500" /> },
          { label: 'MSMEs Onboarded', value: '450+', icon: <Users className="text-indigo-500" /> },
          { label: 'Shipments Verified', value: '12,800+', icon: <Truck className="text-green-500" /> },
          { label: 'ESG Compliance', value: '98.5%', icon: <Leaf className="text-teal-500" /> },
        ].map((stat, i) => (
          <div key={i} className="text-center space-y-2">
            <div className="flex justify-center mb-2">{stat.icon}</div>
            <p className="text-3xl font-black text-gray-900 tracking-tight">{stat.value}</p>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Core Technology Section */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black text-gray-900">Advanced Operational Intelligence</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">
            Our platform goes beyond simple tracking. We provide a full financial and logistics ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="group bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-blue-200 transition-all duration-300 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center mb-8 transform group-hover:rotate-6 transition-transform">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-2xl font-black mb-4 text-gray-900">Escrow-as-a-Service</h3>
            <p className="text-gray-600 leading-relaxed font-medium">
              Eliminate payment risk. Funds are held in smart escrow and only released upon scannable Proof of Delivery (PoD).
            </p>
          </div>

          {/* Card 2 */}
          <div className="group bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-green-200 transition-all duration-300 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mb-8 transform group-hover:-rotate-6 transition-transform">
              <Leaf size={32} />
            </div>
            <h3 className="text-2xl font-black mb-4 text-gray-900">Green Logistics</h3>
            <p className="text-gray-600 leading-relaxed font-medium">
              Every shipment tracks carbon footprints. Automated alerts trigger when compliance thresholds are exceeded.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-purple-200 transition-all duration-300 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-3xl flex items-center justify-center mb-8 transform group-hover:rotate-12 transition-transform">
              <Zap size={32} />
            </div>
            <h3 className="text-2xl font-black mb-4 text-gray-900">Smart Resilience</h3>
            <p className="text-gray-600 leading-relaxed font-medium">
              Damaged goods? Our system auto-claims insurance and schedules immediate replacement orders in real-time.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works / Timeline */}
      <section id="how-it-works" className="bg-gray-900 rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute w-[800px] h-[800px] bg-blue-500 rounded-full blur-[150px] -top-[400px] -right-[400px]"></div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              A Seamless Cycle of <br />
              <span className="text-blue-400">Verified Prosperity</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
              We've engineered a workflow that eliminates friction between buyers, sellers, and logistics providers.
            </p>
            <div className="pt-4">
              <Link 
                to="/verification" 
                className="inline-flex items-center gap-2 text-blue-400 font-bold hover:text-blue-300 transition-colors border-b-2 border-blue-400/30 pb-1"
              >
                Explore Verification Hub <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="space-y-12">
            {[
              { title: "Smart Contracts", desc: "Purchase orders trigger automated escrow holds.", icon: <Lock size={20}/> },
              { title: "IoT Verification", desc: "QR scans and GPS data verify delivery at destination.", icon: <Globe size={20}/> },
              { title: "Instant Settlement", desc: "Escrow funds released instantly for high-trust partners.", icon: <CheckCircle2 size={20}/> },
              { title: "Trust Index Growth", desc: "Performance data builds your MSME credit score.", icon: <TrendingUp size={20}/> },
            ].map((step, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="shrink-0 w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  {step.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-bold">{step.title}</h4>
                  <p className="text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Insight Section */}
      <section className="bg-blue-50 rounded-[3rem] p-12 lg:p-20 overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
          <div className="order-2 lg:order-1 relative">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-blue-100 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white">
                   <BarChart3 size={24} />
                 </div>
                 <div>
                   <h4 className="font-black text-gray-900">Analytics Engine</h4>
                   <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Real-time status</p>
                 </div>
               </div>
               <div className="space-y-4">
                 <div className="h-4 bg-gray-100 rounded-full w-full overflow-hidden">
                   <div className="h-full bg-blue-500 w-[75%] rounded-full"></div>
                 </div>
                 <div className="h-4 bg-gray-100 rounded-full w-full overflow-hidden">
                   <div className="h-full bg-green-500 w-[92%] rounded-full"></div>
                 </div>
                 <div className="h-4 bg-gray-100 rounded-full w-full overflow-hidden">
                   <div className="h-full bg-purple-500 w-[60%] rounded-full"></div>
                 </div>
               </div>
               <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
                 <p className="text-sm font-bold text-gray-400 uppercase">System Health</p>
                 <span className="flex items-center gap-1 text-green-600 font-bold text-sm">
                   <CheckCircle2 size={14} /> Optimized
                 </span>
               </div>
            </div>
            <div className="absolute -bottom-8 -right-8 bg-indigo-600 text-white p-6 rounded-3xl shadow-2xl hidden md:block animate-bounce">
              <Award size={32} />
            </div>
          </div>
          
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-4xl font-black text-gray-900 leading-tight">
              Bridging the <span className="text-blue-600 underline decoration-4 decoration-blue-200 underline-offset-8">Trust Gap</span> in Global MSME Trade
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed font-medium">
              Our unique Trust Score Ledger transforms operational data into financial collateral. Every successful delivery builds your reputation, lowering your premium costs and accelerating fund release.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
                <h5 className="text-blue-600 font-black text-2xl mb-1">24/7</h5>
                <p className="text-gray-500 text-sm font-bold">Live Monitoring</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
                <h5 className="text-blue-600 font-black text-2xl mb-1">0%</h5>
                <p className="text-gray-500 text-sm font-bold">Dispute Friction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Final CTA */}
      <section className="text-center space-y-12 pb-20">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-5xl font-black text-gray-900 tracking-tight">Ready to gain the Edge?</h2>
          <p className="text-gray-500 text-lg font-medium">
            Join the hundreds of MSMEs already scaling their operations with Escrow Edge.
          </p>
          <div className="pt-4">
             <Link 
              to="/dashboard" 
              className="px-12 py-5 bg-blue-600 text-white rounded-2xl font-black shadow-2xl hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all text-xl inline-flex items-center gap-3"
            >
              Get Started Now <Zap size={24} />
            </Link>
          </div>
        </div>

        <footer className="pt-24 border-t border-gray-100">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3 text-2xl font-black text-blue-600">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                <ShieldCheck size={24} />
              </div>
              <span>Escrow Edge</span>
            </div>
            
            <div className="flex gap-8 text-gray-400 font-bold text-sm uppercase tracking-widest">
              <Link to="/inventory" className="hover:text-blue-600 transition-colors">Inventory</Link>
              <Link to="/orders" className="hover:text-blue-600 transition-colors">Orders</Link>
              <Link to="/suppliers" className="hover:text-blue-600 transition-colors">Suppliers</Link>
              <Link to="/alerts" className="hover:text-blue-600 transition-colors">Alerts</Link>
            </div>
            
            <div className="text-gray-400 font-bold text-xs uppercase tracking-[0.2em]">
              © 2026 Escrow Edge Team • All Rights Reserved
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
};

export default Home;
