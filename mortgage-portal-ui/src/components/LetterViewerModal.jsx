import React, { useState, useEffect } from 'react';

function LetterViewerModal({ letter, onClose, editMode, onCopy, onEdit, onCancelEdit, onUpdate, loading }) {
  const [editableText, setEditableText] = useState(letter);

  useEffect(() => {
    setEditableText(letter);
  }, [letter]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 overflow-auto">
      <div className="bg-white p-6 rounded-md shadow-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Decision Letter</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-black text-xl">✕</button>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-48">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
            <span className="ml-4 text-blue-600">Generating Letter...</span>
          </div>
        ) : editMode ? (
          <textarea
            className="w-full h-96 p-3 border text-sm whitespace-pre-wrap font-mono"
            value={editableText}
            onChange={(e) => setEditableText(e.target.value)}
          />
        ) : (
          <pre className="whitespace-pre-wrap text-sm bg-gray-50 p-4 border rounded max-h-[65vh] overflow-y-auto">
            {letter}
          </pre>
        )}

        {!loading && (
          <div className="mt-4 flex justify-end space-x-3">
            {editMode ? (
              <>
                <button onClick={() => onUpdate(editableText)} className="bg-green-600 text-white px-4 py-2 rounded">Update Decision Letter</button>
                <button onClick={onCancelEdit} className="bg-gray-300 px-4 py-2 rounded">Cancel Edit</button>
              </>
            ) : (
              <>
                <button onClick={onCopy} className="bg-blue-600 text-white px-4 py-2 rounded">Copy</button>
                <button onClick={onEdit} className="bg-yellow-500 text-white px-4 py-2 rounded">Edit</button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default LetterViewerModal;