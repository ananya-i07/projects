import React from 'react';
import jsPDF from 'jspdf';

export default function Step5Receipt({ candidate }) {
  const downloadReceipt = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("🗳️ National Voting System", 20, 20);
    doc.setFontSize(14);
    doc.text("Vote Receipt", 20, 35);
    doc.setFontSize(12);
    doc.text(`Candidate Voted: ${candidate.name}`, 20, 50);
    doc.text(`Party: ${candidate.party}`, 20, 60);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 70);
    doc.text("Thank you for casting your vote.", 20, 85);
    doc.save("vote_receipt.pdf");
  };

  if (!candidate) return null;

  return (
    <div className="step-content active">
      <h2>📄 Vote Receipt</h2>
      <p>Thank you for participating in the election.</p>

      <div className="receipt-box">
        <h3>🗳️ You voted for:</h3>
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 'bold' }}>{candidate.name}</div>
          <div style={{ fontSize: 18, color: '#1a2a6c', marginTop: 10 }}>{candidate.party}</div>
        </div>
      </div>

      <div className="btn-group">
        <button className="btn btn-success" onClick={downloadReceipt}>Download PDF Receipt</button>
      </div>
    </div>
  );
}