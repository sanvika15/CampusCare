import React from "react";

const RulesAndRegulations = () => {
  const rules = [
    {
      category: "Accommodation & Hostel Life",
      rules: [
        "Students must submit a valid leave form and obtain approval before leaving campus overnight.",
        "Any absence from the hostel requires prior permission from the warden or rector.",
        "Hostel rooms and property must be respected and kept clean at all times.",
        "Visitors are not allowed in hostel rooms without proper authorization.",
        "Students are expected to return to the hostel before the designated curfew time.",
      ],
    },
    {
      category: "Code of Conduct",
      rules: [
        "Respect all students, faculty, and staff at all times.",
        "Do not engage in bullying, ragging, or harassment of any kind.",
        "Use of abusive language or disruptive behavior will not be tolerated.",
        "Students must maintain discipline during lectures, labs, and campus activities.",
        "Follow all instructions given by faculty and staff members promptly.",
      ],
    },
    {
      category: "Campus Facilities Usage",
      rules: [
        "Do not borrow or use any equipment without prior permission from the faculty or staff in charge.",
        "Library resources must be used responsibly and returned on time.",
        "Sports and recreational facilities should be used respectfully and kept in good condition.",
        "Food and beverages are not allowed inside classrooms, computer labs, or the library.",
      ],
    },
    {
      category: "General Campus Rules",
      rules: [
        "ID cards must be carried at all times inside the campus.",
        "Respect college property, including furniture, classrooms, and labs.",
        "Do not deface walls, benches, or any other part of the campus.",
        "Smoking, alcohol, and drug use are strictly prohibited.",
        "Use dustbins to maintain cleanliness across the campus.",
      ],
    },
    {
      category: "Campus Security & Safety",
      rules: [
        "Comply with all safety and emergency protocols issued by the administration.",
        "Fire safety equipment must not be tampered with under any circumstances.",
        "Report any suspicious or unsafe activity immediately to security staff.",
        "Vehicles must be parked only in designated areas and should follow campus traffic rules.",
      ],
    },
    {
      category: "Maintenance & Responsibilities",
      rules: [
        "Students must report any maintenance issues promptly to the administration.",
        "Electrical appliances should be switched off when not in use.",
        "Water should be used responsibly—avoid wastage.",
        "Hostel and classroom cleanliness is a shared responsibility.",
      ],
    },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          CampusCare Rules & Regulations
        </h1>
        <p className="text-gray-600 text-lg mb-6">
          Guidelines every student and staff member should follow for a safe,
          respectful, and smooth campus life.
        </p>
        {rules.map((section, index) => (
          <div key={index} className="mb-6">
            <h2 className="text-2xl font-semibold text-blue-600 mb-3">
              {section.category}
            </h2>
            <ul className="list-none space-y-2">
              {section.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start text-gray-700">
                  <span className="mr-2">✅</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RulesAndRegulations;
