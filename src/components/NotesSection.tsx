import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { FileText, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function NotesSection() {
  const [notes, setNotes] = useLocalStorage<string>('notes', '');
  const [tempNotes, setTempNotes] = useState(notes);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (tempNotes !== notes) {
        setNotes(tempNotes);
        setLastSaved(new Date());
        toast.success('Notes auto-saved!', { duration: 2000 });
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [tempNotes]);

  return (
    <Card className="p-6 shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
            <FileText className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Auto-Save Notes</h2>
            <p className="text-sm text-muted-foreground">Changes saved automatically</p>
          </div>
        </div>
        {lastSaved && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Save className="w-3 h-3" />
            <span>Saved {lastSaved.toLocaleTimeString()}</span>
          </div>
        )}
      </div>

      <textarea
        value={tempNotes}
        onChange={(e) => setTempNotes(e.target.value)}
        placeholder="Start typing your notes here... They'll be saved automatically after 2 seconds."
        className="w-full min-h-[200px] px-4 py-3 rounded-lg border border-input bg-background text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </Card>
  );
}
