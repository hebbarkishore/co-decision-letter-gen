import React from 'react';

function BorrowerTable({ borrowers, onExplanationClick, onChangeDecisionClick, onGenerateLetterClick }) {
  return (
    <table className="w-full mt-6 table-fixed border">
      <thead className="bg-gray-200">
        <tr>
          <th className="w-1/4 px-4 py-2 text-left">Name</th>
          <th className="w-1/4 px-4 py-2 text-left">Email</th>
          <th className="w-1/4 px-4 py-2 text-left">Status</th>
          <th className="w-1/4 px-4 py-2 text-left">Action</th>
        </tr>
      </thead>
      <tbody>
        {borrowers.map((b, index) => (
          <tr key={index} className="border-t">
            <td className="px-4 py-2 break-words">{b.full_name}</td>
            <td className="px-4 py-2 break-words">{b.email}</td>
            <td className="px-4 py-2 break-words">{b.status || ''}</td>
            <td className="px-4 py-2">
              {b.status && (
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => onExplanationClick(b)}
                    className="bg-blue-600 text-white px-3 py-1 rounded text-sm whitespace-nowrap"
                  >
                    Explanation
                  </button>
                  <button
                    onClick={() => onChangeDecisionClick(b)}
                    className="bg-green-500 text-white px-3 py-1 rounded text-sm whitespace-nowrap"
                  >
                    Change Decision
                  </button>
                  <button
                    onClick={() => onGenerateLetterClick(b)}
                    className="bg-purple-600 text-white px-3 py-1 rounded text-sm whitespace-nowrap"
                  >
                    Generate Letter
                  </button>
                </div>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BorrowerTable;