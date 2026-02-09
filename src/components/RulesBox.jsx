import "./RulesBox.css";

export default function RulesBox() {
  const rules = [
    "Team size should be 2 to 4 members.",
    "Participants must bring their own laptops.",
    "Internet access will be provided.",
    "No plagiarism allowed (strictly checked).",
    "Project must be built within hackathon time.",
    "Final submission should include source code + PPT.",
    "Judges decision will be final.",
  ];

  return (
    <div>
      <h2 className="rulesTitle">Rules & Regulations</h2>
      <p className="rulesDesc">
        Please read all the rules carefully before registering.
      </p>

      <div className="rulesList">
        {rules.map((rule, index) => (
          <div className="ruleItem" key={index}>
            <span className="check">✔</span>
            <p>{rule}</p>
          </div>
        ))}
      </div>

      <div className="feesBox">
        <h3>Hackathon Fees</h3>
        <p>
          Registration Fee: <span>₹200 per Team</span>
        </p>
        <p>
          Payment Mode: <b>UPI / Cash</b>
        </p>
      </div>

      <div className="noteBox">
        <h4>⚠ Important Note</h4>
        <p>Payment confirmation is mandatory after registration.</p>
      </div>
    </div>
  );
}
