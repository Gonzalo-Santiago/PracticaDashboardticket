import React from 'react';
import NewTicketForm from './NewTicketForm';
import TicketList from './TicketList';

const Dashboard = ({ tickets, newTicket, setNewTicket, addTicket, deleteTicket, toggleStatus }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">Gestión de Mantenimiento</h2>
          <p className="text-slate-500">Control de deuda técnica y evolutivos.</p>
        </div>
        <div className="flex gap-4 text-center">
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase">Total</p>
            <p className="text-xl font-bold">{tickets.length}</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase">Abiertos</p>
            <p className="text-xl font-bold text-blue-600">{tickets.filter(t => t.status === 'Abierto').length}</p>
          </div>
        </div>
      </div>

      <NewTicketForm newTicket={newTicket} setNewTicket={setNewTicket} addTicket={addTicket} />

      <TicketList tickets={tickets} deleteTicket={deleteTicket} toggleStatus={toggleStatus} />
    </div>
  );
};

export default Dashboard;
