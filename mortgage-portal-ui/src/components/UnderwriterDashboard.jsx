import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BorrowerTable from './BorrowerTable';
import ReportPanel from './ReportPanel';
import DecisionModal from './DecisionModal';
import LetterViewerModal from './LetterViewerModal';

function UnderwriterDashboard({ user, onSwitch }) {
  const [borrowers, setBorrowers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [report, setReport] = useState(null);
  const [letterView, setLetterView] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  const [loadingLetter, setLoadingLetter] = useState(false);

  const fetchBorrowers = async () => {
    const res = await axios.get('http://localhost:8001/borrower-helper-service/borrowers');
    setBorrowers(res.data);
  };

  useEffect(() => {
    fetchBorrowers();
  }, []);

  const loadDetails = async (b) => {
    setSelected(b);
    const rep = await axios.get(`http://localhost:8006/underwriter-helper-service/application-explanation/borrower/${b.id}`);
    setReport(rep.data);
  };

  const handleDecisionSubmit = async (payload) => {
    await axios.post("http://localhost:8006/underwriter-helper-service/manual-decision-update", payload);
    setShowDecisionModal(false);
    fetchBorrowers();
  };

  const handleGenerateLetter = async (borrowerId, underwriterId) => {
    console.log("Generating letter for borrower ID:", borrowerId, ":by underwriter ID:", underwriterId);
    setLoadingLetter(true);
    try {
      const res = await axios.post(
        `http://localhost:8006/underwriter-helper-service/generate-decision-letter/${borrowerId}`,
        {},
        {
          headers: {
            'x-underwriter-id': underwriterId,
          },
        }
      );
      setLetterView(res.data);
      setEditMode(false);
    } catch (err) {
      console.error("Error generating letter:", err);
    }
    setLoadingLetter(false);
  };

  const handleUpdateLetter = async (borrowerId, updatedText) => {
    await axios.put(
      `http://localhost:8006/underwriter-helper-service/update-decision-letter/${borrowerId}`,
      { letter_text: updatedText }
    );
    setEditMode(false);
    setLetterView(null);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Welcome, {user.full_name}</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={onSwitch}>Switch as Borrower</button>
      </div>

      <BorrowerTable
        borrowers={borrowers}
        onExplanationClick={loadDetails}
        onChangeDecisionClick={(b) => {
          setSelected(b);
          setShowDecisionModal(true);
        }}
        onGenerateLetterClick={(b) => {
          setSelected(b);
          handleGenerateLetter(b.id, user.id);
        }}
      />

      {report && <ReportPanel report={report} onClose={() => setReport(null)} />}

      {showDecisionModal && selected && (
        <DecisionModal
          borrowerId={selected.id}
          underwriterId={user.id}
          onClose={() => setShowDecisionModal(false)}
          onSubmit={handleDecisionSubmit}
        />
      )}

      {letterView && (
        <LetterViewerModal
          letter={letterView.letter_text}
          onClose={() => setLetterView(null)}
          editMode={editMode}
          onCopy={() => navigator.clipboard.writeText(letterView.letter_text)}
          onEdit={() => setEditMode(true)}
          onCancelEdit={() => setEditMode(false)}
          onUpdate={(updatedText) => handleUpdateLetter(selected.id, updatedText)}
          loading={loadingLetter}
        />
      )}
    </div>
  );
}

export default UnderwriterDashboard;