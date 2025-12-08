import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Download, Monitor, Terminal, Settings, Shield, Globe, BookOpen, Mail, Youtube } from 'lucide-react'
import casaLinuxLogo from './assets/Casa_Linux_1.0.png'
import './App.css'

function App() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleDownload = () => {
    window.open('https://drive.google.com/drive/folders/1TGjBe_jMx4FmhoJRDxMIaRISrmdm1YLL?usp=sharing', '_blank' )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 relative overflow-hidden">
      {/* Background Pattern - Debian inspired */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-red-500 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border-2 border-red-400 rounded-lg rotate-45"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border-2 border-red-600 rounded-full"></div>
        <div className="absolute bottom-40 right-1/3 w-20 h-20 border-2 border-red-500 rounded-lg rotate-12"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8">
        {/* Logo Section */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-col items-center mb-8">
            <img 
              src={casaLinuxLogo} 
              alt="Casa Linux Logo" 
              className="w-80 h-80 md:w-96 md:h-96 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        {/* Title and Description */}
        <div className={`text-center mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Casa Linux
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-4 max-w-3xl mx-auto leading-relaxed font-semibold">
            A remasterização brasileira que evoluiu para um <span className="text-red-400">Debian Híbrido</span> (Stable, Testing e Sid)
          </p>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-4">
            Oferecendo a <span className="text-red-300 font-semibold">pureza</span> e a <span className="text-red-300 font-semibold">estabilidade</span> do Debian com a vanguarda das versões mais recentes
          </p>
          <p className="text-base text-slate-400 max-w-2xl mx-auto">
            Com configurações de segurança aprimoradas para atualizações seguras e um foco renovado na experiência do usuário, o Casa Linux entrega um sistema operacional robusto, intuitivo e desenvolvido com carinho para a comunidade brasileira.
          </p>
        </div>

        {/* Features */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-col items-center text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl hover:bg-red-500/10 transition-all duration-300 hover:scale-105 border border-slate-700 hover:border-red-500/50">
            <Monitor className="w-8 h-8 text-red-400 mb-2" />
            <span className="text-white text-sm font-medium">GNOME Integrado</span>
          </div>
          <div className="flex flex-col items-center text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl hover:bg-red-500/10 transition-all duration-300 hover:scale-105 border border-slate-700 hover:border-red-500/50">
            <Terminal className="w-8 h-8 text-red-400 mb-2" />
            <span className="text-white text-sm font-medium">Debian Puro</span>
          </div>
          <div className="flex flex-col items-center text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl hover:bg-red-500/10 transition-all duration-300 hover:scale-105 border border-slate-700 hover:border-red-500/50">
            <Shield className="w-8 h-8 text-red-400 mb-2" />
            <span className="text-white text-sm font-medium">Segurança Aprimorada</span>
          </div>
          <div className="flex flex-col items-center text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl hover:bg-red-500/10 transition-all duration-300 hover:scale-105 border border-slate-700 hover:border-red-500/50">
            <Settings className="w-8 h-8 text-red-400 mb-2" />
            <span className="text-white text-sm font-medium">Configuração Fácil</span>
          </div>
        </div>

        {/* Download Button */}
        <div className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Button 
            onClick={handleDownload}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-8 rounded-full text-lg shadow-2xl hover:shadow-red-500/25 transition-all duration-300 hover:scale-105 transform"
          >
            <Download className="w-6 h-6 mr-3" />
            Baixar Casa Linux
          </Button>
          <p className="text-slate-400 text-sm mt-4 text-center">
            Versão 2026 - Gratuito e Open Source | Debian Híbrido (Stable, Testing, Sid)
          </p>
        </div>

        {/* Footer */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-4">
            <a href="https://casalinuxos.blogspot.com/" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 transition-colors duration-200 flex items-center">
              <BookOpen className="w-5 h-5 mr-2" />
              Blog Casa Linux
            </a>
            <a href="https://casalinux.github.io/" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 transition-colors duration-200 flex items-center">
              <Globe className="w-5 h-5 mr-2" />
              Site Oficial
            </a>
            <a href="https://www.youtube.com/@CasaLinux" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 transition-colors duration-200 flex items-center">
              <Youtube className="w-5 h-5 mr-2" />
              Canal no YouTube
            </a>
          </div>
          <div className="flex flex-col items-center gap-2 mb-4">
            <p className="text-red-400 text-sm flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              Contato: <a href="mailto:casalinuxos@gmail.com" className="underline ml-1">casalinuxos@gmail.com</a>
            </p>
            <p className="text-red-400 text-sm">
              Professor Fábio Dias Silveira / Contato: <a href="mailto:fabio140185@gmail.com" className="underline">fabio140185@gmail.com</a>
            </p>
          </div>
          <p className="text-red-400 text-sm">
            Feito com ❤️ para a comunidade brasileira
          </p>
          <p className="text-red-500 text-xs mt-2">
            © 2026 Casa Linux - Todos os direitos reservados
          </p>
          <p className="text-slate-500 text-xs mt-4">
            Inspirado pela pureza e estabilidade do Debian | Integrado com GNOME
          </p>
        </div>
      </div>

      {/* Floating Elements - Debian red inspired */}
      <div className="absolute top-1/4 left-8 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 right-12 w-3 h-3 bg-red-400 rounded-full animate-pulse delay-1000"></div>
      <div className="absolute bottom-1/4 left-1/5 w-2 h-2 bg-red-600 rounded-full animate-pulse delay-500"></div>
      <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-red-500 rounded-full animate-pulse delay-1500"></div>
    </div>
   )
}

export default App
