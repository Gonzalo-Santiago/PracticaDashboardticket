import React from 'react';
import TicketItem from './TicketItem';

const TicketList = ({ tickets, deleteTicket, toggleStatus }) => {
  return (
    <div className="grid grid-cols-1 gap-4">
      {tickets.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl py-20 text-center text-slate-400">
          El backlog está vacío. ¡Buen trabajo!
        </div>
      ) : (
        tickets.map(ticket => (
          <TicketItem key={ticket.id} ticket={ticket} deleteTicket={deleteTicket} toggleStatus={toggleStatus} />
        ))
      )}
    </div>
  );
};

export default TicketList;
