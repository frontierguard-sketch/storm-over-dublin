// Scenario setup reference transcribed from Rulebook 12.2.8–12.2.11.
// Formation labels are preserved; this is not a counter-by-counter placement engine.
export const SCENARIO_SETUP_1916 = {
  government: [
    { area:"06", name:"Royal Barracks", options:[
      "Either Dublin (10th RDFus) and 10th RDFus (D Coy)",
      "or 10th RDFus (A Coy, B Coy, C Coy, and D Coy)"
    ]},
    { area:"07", name:"Parkgate", options:["Ireland (Cowan)"] },
    { area:"10", name:"Viceregal Lodge", options:["Ireland (Wimborne)"] },
    { area:"11", name:"Marlborough Barracks", options:[
      "Either Dublin (6th RCR) and 6th RCR (12th PWRL)",
      "or 6th RCR (3/1st City, 3/1st CLY, 3/1st WHY, 5th RIL, and 12th PWRL)"
    ]},
    { area:"12", name:"Constabulary Barracks", options:["Dublin (RIC Cadets)"] },
    { area:"24", name:"North Wall Station", options:["6th RCR (Convoy)"] },
    { area:"30", name:"Portobello Barracks", options:[
      "Either Dublin (Kennard and 3rd RIRif) and 3rd RIRif (Colthurst and D Coy)",
      "or Dublin (Kennard) and 3rd RIRif (Colthurst, A Coy, B Coy, C Coy, and D Coy)"
    ]},
    { area:"33", name:"Richmond Barracks", options:[
      "Either Dublin (3rd Irish)",
      "or 3rd Irish (A Coy, B Coy, C Coy, and D Coy)"
    ]},
    { area:"39", name:"Dublin Castle", options:["Ireland (Price)"] }
  ],
  rebel: [
    { area:"02", name:"Liberty Hall", options:[
      "HQ (Clarke, J Connolly, MacDermott, P Pearse, G Plunkett, J Plunkett, A Coy, and Cumann)",
      "ICA (S Connolly, Mallin, Markievicz, A Coy, B Coy, C Coy, D Coy, and E Coy)",
      "1st Dublin (Heuston and D Coy)",
      "4th Dublin (E Coy)"
    ]},
    { area:"05", name:"Four Courts", options:[
      "1st Dublin (Béaslai, E Daly, Holohan, A Coy, B Coy, C Coy, F Coy, G Coy, and Fianna)"
    ]},
    { area:"44", name:"Boland’s Bakery", options:[
      "3rd Dublin (de Valera, and A Coy, C Coy, and D Coy)"
    ]},
    { area:"51", name:"Area 51", options:[
      "4th Dublin (Brugha, Céannt, and A Coy, D Coy, and F Coy)"
    ]},
    { area:"57", name:"St Stephens Green", options:[
      "2nd Dublin (MacBride, MacDonagh, O’Hanrahan, A Coy, B Coy, C Coy, D Coy, and Fianna)"
    ]}
  ],
  notes: [
    "Rebel Player draws 45 Units from the Rebel Cup and places them in the listed areas.",
    "Government may choose the optional British Large Unit set-up in Rulebook 12.2.8; units not chosen are placed in the Removed Box.",
    "Turn 2 Convoy: activate Area 24 and assault Area 05 in Impulse 0.",
    "Turn 2 Charge of the Lancers: activate Area 11 and assault Area 02 or Area 03 in Impulse 2."
  ]
};
