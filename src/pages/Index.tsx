import ProfileSection from '@/components/ProfileSection';
import TodoSection from '@/components/TodoSection';
import PreferencesSection from '@/components/PreferencesSection';
import NotesSection from '@/components/NotesSection';
import StorageStats from '@/components/StorageStats';
import { HardDrive } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-accent shadow-[var(--shadow-md)]">
              <HardDrive className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Local Storage Demo
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore client-side data persistence with these interactive examples. All data is stored locally in your browser.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-6 animate-in fade-in slide-in-from-left duration-700">
            <ProfileSection />
            <PreferencesSection />
          </div>
          
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-700">
            <TodoSection />
            <NotesSection />
            <StorageStats />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-muted-foreground animate-in fade-in duration-1000 delay-300">
          <p>Built with React, TypeScript, and Tailwind CSS • No backend required</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
