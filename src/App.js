import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Tutorial from './components/Tutorial';
import Auditor from './components/Auditor';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

// Firestore
import { db } from './firebase';
import { collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc, serverTimestamp, query, orderBy } from 'firebase/firestore';

const App = () => {
  const [activeTab, setActiveTab] = useState('tutorial');
  const [tickets, setTickets] = useState([]);
  const [newTicket, setNewTicket] = useState({ title: '', type: 'Correctivo', priority: 'Media' });
  const [codeToAudit, setCodeToAudit] = useState('// Pega tu código aquí\nvar x = 10;\nfunction test(){\n  if(x == 10){\n    alert("Error");\n  }\n}');
  const [auditResults, setAuditResults] = useState([]);

  // --- Lógica de Auditoría de Código ---
  const runAudit = () => {
    const findings = [];
    const lines = codeToAudit.split('\n');

    lines.forEach((line, index) => {
      // Regla 1: Uso de 'var' (Obsolescencia)
      if (line.includes('var ')) {
        findings.push({
          line: index + 1,
          msg: 'Uso de "var" detectado. Se recomienda usar "let" o "const" para evitar problemas de scope.',
          severity: 'Baja'
        });
      }
      // Regla 2: Uso de alert (Mala práctica en producción)
      if (line.includes('alert(')) {
        findings.push({
          line: index + 1,
          msg: 'Uso de "alert()" detectado. Bloquea el hilo principal; usa modales personalizados.',
          severity: 'Media'
        });
      }
      // Regla 3: Comparación débil
      if (line.includes(' == ') && !line.includes(' === ')) {
        findings.push({
          line: index + 1,
          msg: 'Comparación débil (==). Usa comparación estricta (===) para evitar coerción de tipos.',
          severity: 'Media'
        });
      }
      // Regla 4: Funciones vacías
      if (line.match(/function.*\{\s*\}/)) {
        findings.push({
          line: index + 1,
          msg: 'Función vacía detectada. Elimina código muerto para mejorar la mantenibilidad.',
          severity: 'Baja'
        });
      }
    });

    setAuditResults(findings);
  };

  // --- Lógica del Dashboard de Mantenimiento (con Firestore) ---

  // Escucha en tiempo real la colección 'tickets'
  useEffect(() => {
    const q = query(collection(db, 'tickets'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, snapshot => {
      setTickets(snapshot.docs.map(d => {
        const data = d.data();
        return {
          id: d.id,
          title: data.title,
          type: data.type,
          priority: data.priority,
          status: data.status || 'Abierto',
          date: data.date || (data.createdAt ? data.createdAt.toDate().toLocaleDateString() : '')
        };
      }));
    }, err => {
      console.error('Error en la escucha de Firestore:', err);
    });

    return () => unsubscribe();
  }, []);

  const addTicket = async () => {
    if (!newTicket.title) return;
    const ticket = {
      ...newTicket,
      status: 'Abierto',
      createdAt: serverTimestamp()
    };
    try {
      const docRef = await addDoc(collection(db, 'tickets'), ticket);
      console.log('Ticket creado:', docRef.id);
      setNewTicket({ title: '', type: 'Correctivo', priority: 'Media' });
    } catch (err) {
      console.error('Error añadiendo ticket:', err);
    }
  };

  const deleteTicket = async (id) => {
    try {
      await deleteDoc(doc(db, 'tickets', id));
      console.log('Ticket borrado:', id);
    } catch (err) {
      console.error('Error borrando ticket:', err);
    }
  };

  const toggleStatus = async (id) => {
    try {
      const t = tickets.find(t => t.id === id);
      if (!t) return;
      const newStatus = t.status === 'Abierto' ? 'Resuelto' : 'Abierto';
      await updateDoc(doc(db, 'tickets', id), { status: newStatus });
      console.log('Estado actualizado:', id, newStatus);
    } catch (err) {
      console.error('Error actualizando estado:', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="md:ml-64 p-4 md:p-10">

        {activeTab === 'tutorial' && <Tutorial />}

        {activeTab === 'auditoria' && (
          <Auditor codeToAudit={codeToAudit} setCodeToAudit={setCodeToAudit} runAudit={runAudit} auditResults={auditResults} />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard tickets={tickets} newTicket={newTicket} setNewTicket={setNewTicket} addTicket={addTicket} deleteTicket={deleteTicket} toggleStatus={toggleStatus} />
        )}

      </main>

      <Footer />
    </div>
  );
};

export default App;