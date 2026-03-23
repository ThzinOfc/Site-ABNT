"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle, 
  FileUp, 
  Loader2, 
  ChevronLeft, 
  ArrowRight, 
  Sparkles, 
  Download, 
  FileCheck 
} from "lucide-react";
import Link from "next/link";

export default function FormatterPage() {
  // Estados dos Dados do Trabalho
  const [nome, setNome] = useState("");
  const [orientador, setOrientador] = useState("");
  const [instituicao, setInstituicao] = useState("");
  const [curso, setCurso] = useState("");
  const [titulo, setTitulo] = useState("");
  const [subtitulo, setSubtitulo] = useState("");
  const [cidade, setCidade] = useState("");
  const [ano, setAno] = useState("");
  
  // Estados de Configuração e Arquivo
  const [tipoTrabalho, setTipoTrabalho] = useState("Trabalho Acadêmico");
  const [fonte, setFonte] = useState("Arial"); // Nova opção de fonte
  const [arquivo, setArquivo] = useState<File | null>(null);
  
  // Estados de Interface
  const [carregando, setCarregando] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const lidarComEnvio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!arquivo) return alert("Por favor, selecione um arquivo .docx primeiro!");

    setCarregando(true);
    setDownloadUrl(null); 

    const formData = new FormData();
    formData.append("arquivo", arquivo);
    formData.append("nome", nome);
    formData.append("orientador", orientador);
    formData.append("instituicao", instituicao);
    formData.append("curso", curso);
    formData.append("titulo", titulo);
    formData.append("subtitulo", subtitulo);
    formData.append("tipoTrabalho", tipoTrabalho);
    formData.append("cidade", cidade);
    formData.append("ano", ano);
    formData.append("fonte", fonte); // Enviando a fonte escolhida

    try {
      const response = await fetch("/api/formatar", { method: "POST", body: formData });
      
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        setDownloadUrl(url);
      } else {
        const errorData = await response.json();
        alert("Erro no processamento: " + (errorData.erro || "Falha desconhecida"));
      }
    } catch (error) {
      alert("Erro de conexão com o servidor.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-8 transition-colors group">
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform"/> Voltar para o início
        </Link>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-[2rem] shadow-xl shadow-blue-900/5 border border-slate-200 overflow-hidden"
        >
          {/* Cabeçalho do Card */}
          <div className="bg-blue-600 p-8 text-white">
            <h1 className="text-3xl font-bold flex items-center gap-3">
              Configurações do Trabalho <Sparkles size={28}/>
            </h1>
            <p className="opacity-80 mt-2 text-blue-100">Preencha os dados da capa e anexe seu arquivo para processamento.</p>
          </div>

          <form onSubmit={lidarComEnvio} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Seção 1: Identificação */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700">Identificação</label>
              <input type="text" placeholder="Seu Nome Completo" value={nome} onChange={(e) => setNome(e.target.value)} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900" required />
              <input type="text" placeholder="Orientador(a)" value={orientador} onChange={(e) => setOrientador(e.target.value)} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900" />
            </div>

            {/* Seção 2: Instituição */}
            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700">Instituição & Curso</label>
              <input type="text" placeholder="Ex: UFMA" value={instituicao} onChange={(e) => setInstituicao(e.target.value)} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900" required />
              <input type="text" placeholder="Ex: Filosofia" value={curso} onChange={(e) => setCurso(e.target.value)} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900" required />
            </div>

            {/* Seção 3: Título */}
            <div className="md:col-span-2 space-y-4">
              <label className="block text-sm font-bold text-slate-700">Título do Trabalho</label>
              <div className="flex gap-4">
                <input type="text" placeholder="Título Principal" value={titulo} onChange={(e) => setTitulo(e.target.value)} className="flex-[2] bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900" required />
                <input type="text" placeholder="Subtítulo" value={subtitulo} onChange={(e) => setSubtitulo(e.target.value)} className="flex-1 bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900" />
              </div>
            </div>

            {/* Seção 4: Configurações ABNT */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Tipo</label>
                <select value={tipoTrabalho} onChange={(e) => setTipoTrabalho(e.target.value)} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none text-gray-900 font-medium">
                  <option value="Trabalho Acadêmico">Trabalho de Disciplina</option>
                  <option value="TCC">TCC</option>
                  <option value="Monografia">Monografia</option>
                </select>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Fonte</label>
                <select value={fonte} onChange={(e) => setFonte(e.target.value)} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl outline-none text-gray-900 font-medium">
                  <option value="Arial">Arial</option>
                  <option value="Times New Roman">Times New Roman</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Cidade</label>
                <input type="text" placeholder="Cidade" value={cidade} onChange={(e) => setCidade(e.target.value)} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900" required />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Ano</label>
                <input type="text" placeholder="Ano" value={ano} onChange={(e) => setAno(e.target.value)} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-900" required />
              </div>
            </div>

            {/* Seção 5: Upload */}
            <div className="md:col-span-2">
              <div className="relative border-2 border-dashed border-slate-200 rounded-[2rem] p-8 text-center hover:bg-blue-50 hover:border-blue-400 transition-all cursor-pointer group">
                <input type="file" accept=".docx" onChange={(e) => setArquivo(e.target.files?.[0] || null)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <div className="flex flex-col items-center gap-2">
                  <div className="bg-blue-100 p-4 rounded-full text-blue-600 group-hover:scale-110 transition-transform">
                    <FileUp size={32}/>
                  </div>
                  <p className="font-bold text-slate-700">{arquivo ? arquivo.name : "Clique ou arraste seu arquivo .docx"}</p>
                  <p className="text-sm text-slate-400">Tamanho máximo sugerido: 10MB</p>
                </div>
              </div>
            </div>

            {/* Botão de Processamento */}
            <button
              type="submit"
              disabled={carregando}
              className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-lg py-5 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-500/30 active:scale-[0.98] disabled:bg-slate-300 disabled:shadow-none"
            >
              {carregando ? (
                <>Processando com IA <Loader2 className="animate-spin" size={24}/></>
              ) : (
                <>Processar Documento <ArrowRight size={24}/></>
              )}
            </button>
          </form>

          {/* Área de Resultado e Download */}
          <AnimatePresence>
            {downloadUrl && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-8 bg-blue-50 border-t border-blue-100 flex flex-col items-center gap-4"
              >
                <div className="flex items-center gap-2 text-blue-700 font-bold">
                  <FileCheck size={24}/> Trabalho formatado com sucesso!
                </div>
                <a 
                  href={downloadUrl} 
                  download={`Trabalho_ABNT_${nome.replace(/\s+/g, "_") || "Final"}.docx`}
                  className="bg-green-600 hover:bg-green-700 text-white font-black px-12 py-4 rounded-2xl shadow-lg shadow-green-500/20 transition-all flex items-center gap-3 animate-bounce"
                >
                  Baixar Arquivo Word <Download size={24}/>
                </a>
                <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Documento revisado e pronto para entrega</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}