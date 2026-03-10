import { useState, useEffect, useCallback, useRef } from 'react';

const API_URL = '/api/data';

const defaultData = {
  notes: [],
  moments: [],
  reminders: [],
  dreams: [],
  settings: {
    relationshipStartDate: '2024-03-09',
    partnerName: 'Dai',
    theme: 'romantic',
    visitCount: 0
  }
};

export function useStorage() {
  const [data, setData] = useState(defaultData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const saveTimeout = useRef(null);

  // Load data from server
  const loadData = useCallback(async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Error al cargar datos');
      const serverData = await res.json();
      setData({ ...defaultData, ...serverData });
      setError(null);
    } catch (err) {
      console.error('Error cargando datos:', err);
      // Fallback to localStorage
      const local = localStorage.getItem('love-app-data');
      if (local) {
        try {
          setData({ ...defaultData, ...JSON.parse(local) });
        } catch {
          setData(defaultData);
        }
      }
      setError('No se pudo conectar al servidor. Usando datos locales.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Save data to server (debounced)
  const saveData = useCallback(async (newData) => {
    // Always save locally as backup
    localStorage.setItem('love-app-data', JSON.stringify(newData));

    // Debounce server save
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(async () => {
      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newData)
        });
        if (!res.ok) throw new Error('Error al guardar');
        setError(null);
      } catch (err) {
        console.error('Error guardando datos:', err);
        setError('Datos guardados localmente. Se sincronizarán cuando haya conexión.');
      }
    }, 500);
  }, []);

  useEffect(() => {
    loadData();
    return () => {
      if (saveTimeout.current) clearTimeout(saveTimeout.current);
    };
  }, [loadData]);

  // Generate unique ID
  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  // NOTES
  const addNote = useCallback((note) => {
    setData(prev => {
      const newData = {
        ...prev,
        notes: [{ ...note, id: generateId(), date: new Date().toISOString() }, ...prev.notes]
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  const updateNote = useCallback((id, updates) => {
    setData(prev => {
      const newData = {
        ...prev,
        notes: prev.notes.map(n => n.id === id ? { ...n, ...updates } : n)
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  const deleteNote = useCallback((id) => {
    setData(prev => {
      const newData = {
        ...prev,
        notes: prev.notes.filter(n => n.id !== id)
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  // MOMENTS
  const addMoment = useCallback((moment) => {
    setData(prev => {
      const newData = {
        ...prev,
        moments: [{ ...moment, id: generateId() }, ...prev.moments]
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  const updateMoment = useCallback((id, updates) => {
    setData(prev => {
      const newData = {
        ...prev,
        moments: prev.moments.map(m => m.id === id ? { ...m, ...updates } : m)
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  const deleteMoment = useCallback((id) => {
    setData(prev => {
      const newData = {
        ...prev,
        moments: prev.moments.filter(m => m.id !== id)
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  // REMINDERS
  const addReminder = useCallback((reminder) => {
    setData(prev => {
      const newData = {
        ...prev,
        reminders: [{ ...reminder, id: generateId(), notified: false }, ...prev.reminders]
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  const updateReminder = useCallback((id, updates) => {
    setData(prev => {
      const newData = {
        ...prev,
        reminders: prev.reminders.map(r => r.id === id ? { ...r, ...updates } : r)
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  const deleteReminder = useCallback((id) => {
    setData(prev => {
      const newData = {
        ...prev,
        reminders: prev.reminders.filter(r => r.id !== id)
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  // DREAMS
  const addDream = useCallback((dream) => {
    setData(prev => {
      const newData = {
        ...prev,
        dreams: [{ ...dream, id: generateId(), date: new Date().toISOString(), status: 'soñando' }, ...prev.dreams]
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  const updateDream = useCallback((id, updates) => {
    setData(prev => {
      const newData = {
        ...prev,
        dreams: prev.dreams.map(d => d.id === id ? { ...d, ...updates } : d)
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  const deleteDream = useCallback((id) => {
    setData(prev => {
      const newData = {
        ...prev,
        dreams: prev.dreams.filter(d => d.id !== id)
      };
      saveData(newData);
      return newData;
    });
  }, [saveData]);

  // IMPORT / EXPORT
  const exportAllData = useCallback(() => {
    return data;
  }, [data]);

  const importData = useCallback((importedData) => {
    const merged = { ...defaultData, ...importedData };
    setData(merged);
    saveData(merged);
  }, [saveData]);

  return {
    data,
    loading,
    error,
    // Notes
    addNote,
    updateNote,
    deleteNote,
    // Moments
    addMoment,
    updateMoment,
    deleteMoment,
    // Reminders
    addReminder,
    updateReminder,
    deleteReminder,
    // Dreams
    addDream,
    updateDream,
    deleteDream,
    // Import/Export
    exportAllData,
    importData,
    // Reload
    reload: loadData
  };
}
