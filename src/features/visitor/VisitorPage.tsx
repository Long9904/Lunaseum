import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Camera, MessageCircle, FileText, LogOut, Moon, Sun } from 'lucide-react';
import QRScanner from './components/QRScanner';
import Chatbot from './components/Chatbot';
import PolicyPage from './components/PolicyPage';
import { toast } from 'sonner';
import MoonIcon from '@/components/MoonIcon';

const VisitorPage = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<'scan' | 'chat' | 'policy'>('scan');
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Initialize theme from localStorage or default to dark
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDark(false);
      document.documentElement.classList.add('light');
    } else {
      setIsDark(true);
      document.documentElement.classList.remove('light');
    }
  }, []);

  const handleLogout = () => {
    toast.success('Logged out successfully');
    navigate('/');
  };

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    if (newTheme) {
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/90 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MoonIcon className="w-6 h-6 text-primary" />
              <h1 className="text-lg font-bold text-gradient-gold">Lunaseum</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                onClick={toggleTheme}
                className="rounded-full"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout}
                className="rounded-full"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {activeView === 'scan' && <QRScanner />}
        {activeView === 'chat' && <Chatbot />}
        {activeView === 'policy' && <PolicyPage />}
      </main>

      {/* Bottom Navigation */}
      <nav className="border-t border-border bg-card/95 backdrop-blur-xl sticky bottom-0 z-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-2 py-2">
            <Button
              variant={activeView === 'scan' ? 'default' : 'ghost'}
              className="flex-col h-auto py-3 rounded-xl"
              onClick={() => setActiveView('scan')}
            >
              <Camera className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Scan</span>
            </Button>
            <Button
              variant={activeView === 'chat' ? 'default' : 'ghost'}
              className="flex-col h-auto py-3 rounded-xl"
              onClick={() => setActiveView('chat')}
            >
              <MessageCircle className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Chat</span>
            </Button>
            <Button
              variant={activeView === 'policy' ? 'default' : 'ghost'}
              className="flex-col h-auto py-3 rounded-xl"
              onClick={() => setActiveView('policy')}
            >
              <FileText className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">Policy</span>
            </Button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default VisitorPage;
