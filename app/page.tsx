"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, Sparkles, Layout, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050A18] text-white font-sans overflow-hidden">
      {/* Navbar com animação */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="p-6 flex justify-between items-center max-w-6xl mx-auto relative z-10"
      >
        <div className="text-2xl font-black tracking-tighter flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg"><Layout size={24}/></div>
          ABNT<span className="text-blue-500">.AI</span>
        </div>
        <Link href="/formatador" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-2 rounded-full font-bold hover:bg-white hover:text-black transition-all">
          Acessar Painel
        </Link>
      </motion.nav>

      <main className="relative flex flex-col items-center justify-center text-center px-6 pt-20 pb-32 max-w-4xl mx-auto z-10">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-[0.9] tracking-tight">
            Formatação <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Inteligente.</span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed"
        >
          O primeiro formatador ABNT que entende seu texto. Capa, sumário e normas aplicadas em um clique.
        </motion.p>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href="/formatador" className="bg-blue-600 text-white text-xl font-bold px-10 py-5 rounded-2xl shadow-[0_0_40px_-10px_rgba(37,99,235,0.6)] hover:bg-blue-500 transition-all flex items-center gap-3">
            Começar Agora <Sparkles size={24} className="text-yellow-300 fill-yellow-300"/>
          </Link>
        </motion.div>
      </main>

      {/* Grid de Features */}
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 pb-20 relative z-10">
        {[
          { icon: <FileText className="text-blue-400"/>, title: "Estrutura Real", desc: "Folha de rosto e sumário impecáveis." },
          { icon: <Sparkles className="text-cyan-400"/>, title: "Llama 3 Power", desc: "IA de última geração revisando seu tom formal." },
          { icon: <Layout className="text-indigo-400"/>, title: "Margens 3x2", desc: "Configuração automática de medidas NBR." }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + (i * 0.1) }}
            className="bg-white/[0.03] p-8 rounded-3xl border border-white/10 hover:border-blue-500/50 transition-colors group"
          >
            <div className="mb-4 bg-white/5 w-12 h-12 flex items-center justify-center rounded-xl group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-slate-500">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Efeito de luz no fundo */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full"></div>
    </div>
  );
}