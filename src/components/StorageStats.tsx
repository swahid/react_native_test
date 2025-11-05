import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Database, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function StorageStats() {
  const [storageSize, setStorageSize] = useState<number>(0);
  const [itemCount, setItemCount] = useState<number>(0);

  const calculateStorage = () => {
    let size = 0;
    let count = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        size += localStorage[key].length + key.length;
        count++;
      }
    }
    setStorageSize(size);
    setItemCount(count);
  };

  useEffect(() => {
    calculateStorage();
    const interval = setInterval(calculateStorage, 1000);
    return () => clearInterval(interval);
  }, []);

  const clearAll = () => {
    if (window.confirm('Are you sure you want to clear all stored data?')) {
      localStorage.clear();
      calculateStorage();
      toast.success('All data cleared!');
      setTimeout(() => window.location.reload(), 1000);
    }
  };

  return (
    <Card className="p-6 shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-shadow">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
          <Database className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Storage Info</h2>
          <p className="text-sm text-muted-foreground">Local storage statistics</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center p-4 rounded-lg bg-muted/50">
          <span className="text-muted-foreground">Storage Used</span>
          <span className="font-semibold text-foreground">{(storageSize / 1024).toFixed(2)} KB</span>
        </div>

        <div className="flex justify-between items-center p-4 rounded-lg bg-muted/50">
          <span className="text-muted-foreground">Items Stored</span>
          <span className="font-semibold text-foreground">{itemCount}</span>
        </div>

        <Button 
          onClick={clearAll} 
          variant="destructive" 
          className="w-full gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Clear All Data
        </Button>
      </div>
    </Card>
  );
}
