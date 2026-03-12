/* ============================================================
   Questions Data (embedded for file:// compatibility)
   ============================================================ */

const QuestionsData = {
  "knowledgeChecks": {
    "section1": [
      {
        "id": "kc1-1",
        "type": "multiple-choice",
        "question": "Which of the following is considered Protected Health Information (PHI)?",
        "options": [
          "The total number of 911 calls your station responded to last month",
          "A patient's name linked to their blood pressure reading in your ePCR",
          "The make and model of your ambulance",
          "General EMS training materials used by your agency"
        ],
        "correctIndex": 1,
        "feedback": {
          "correct": "Correct! A patient's name combined with health information (like a blood pressure reading) in an ePCR is PHI because it links an identifier to health data.",
          "incorrect": "Not quite. PHI is individually identifiable health information. A patient's name linked to their blood pressure reading in your ePCR combines an identifier with health data \u2014 that's PHI."
        }
      },
      {
        "id": "kc1-2",
        "type": "multiple-choice",
        "question": "During a shift change briefing, you mention: 'We transported a 67-year-old male from 412 Pine Street with chest pain.' Which element makes this statement PHI rather than general clinical information?",
        "options": [
          "Mentioning chest pain — that's health information",
          "The patient's age alone makes it identifiable",
          "The specific home address (412 Pine Street) is a HIPAA identifier that links to the health information",
          "Verbal statements are never considered PHI"
        ],
        "correctIndex": 2,
        "feedback": {
          "correct": "Correct! The home address is one of the 18 HIPAA identifiers. Combined with health information (chest pain, age, transport), it creates PHI. Age alone typically isn't sufficient unless the patient is 90+, but a specific address directly identifies an individual.",
          "incorrect": "The home address (412 Pine Street) is a HIPAA identifier. When linked with health information (chest pain, transport details), it becomes PHI. Health information alone isn't PHI — it's the combination with an identifier that triggers HIPAA protections."
        }
      },
      {
        "id": "kc1-3",
        "type": "multiple-choice",
        "question": "Your ePCR system exports a report showing: 'Patient presented with shortness of breath. Administered albuterol via nebulizer. Vitals: BP 138/88, HR 96, SpO2 91%.' No name, DOB, or address is attached. Is this PHI?",
        "options": [
          "Yes — any health information is automatically PHI",
          "Yes — the specific vital signs could identify someone",
          "No — without any of the 18 identifiers linked, this is de-identified health information",
          "No — but only because it's in an electronic system"
        ],
        "correctIndex": 2,
        "feedback": {
          "correct": "Correct! Health information without any of the 18 HIPAA identifiers attached is considered de-identified data. While still clinically sensitive, it doesn't meet the definition of PHI because it can't be linked to a specific individual.",
          "incorrect": "This is de-identified health information — not PHI. For data to be PHI, it must combine health information WITH one or more of the 18 HIPAA identifiers (name, DOB, address, SSN, etc.). Without that link, HIPAA protections don't technically apply, though the data should still be handled carefully."
        }
      }
    ],
    "section2": [
      {
        "id": "kc2-1",
        "type": "multiple-choice",
        "question": "A paramedic gives a verbal patient report to the receiving ER nurse during hospital handoff. This disclosure is permitted under which category?",
        "options": [
          "Payment \u2014 because the hospital will bill for services",
          "Treatment \u2014 because it's necessary for continuity of patient care",
          "Healthcare Operations \u2014 because it's part of routine EMS workflow",
          "It is NOT permitted \u2014 a signed authorization is required first"
        ],
        "correctIndex": 1,
        "feedback": {
          "correct": "Correct! Sharing patient information during a hospital handoff is a Treatment disclosure \u2014 it's essential for continuity of care. No patient authorization is needed for TPO disclosures.",
          "incorrect": "This is a Treatment disclosure. Sharing patient information during handoff is necessary for continuity of care, which falls under the Treatment category of permitted uses. No authorization is needed."
        }
      },
      {
        "id": "kc2-2",
        "type": "multiple-choice",
        "question": "A police officer arrives at the scene of a domestic violence call and asks you for the patient's name and injuries. The patient is conscious and has not given consent to share. What should you do?",
        "options": [
          "Provide all requested information — law enforcement always has access to patient data",
          "Share only the patient's name but not their injuries",
          "Decline to share PHI and explain that HIPAA limits disclosure to law enforcement without a court order, warrant, or specific legal exception",
          "Share the information verbally but refuse to put anything in writing"
        ],
        "correctIndex": 2,
        "feedback": {
          "correct": "Correct! Law enforcement does not automatically have access to PHI. HIPAA permits limited disclosures to law enforcement only under specific circumstances (court order, warrant, threat to safety, etc.). When in doubt, share only what's legally required and consult your supervisor.",
          "incorrect": "Law enforcement requests don't override HIPAA. You should decline and explain that PHI can only be shared with law enforcement under specific legal exceptions (court order, warrant, imminent threat). The form of disclosure (verbal vs. written) doesn't matter — HIPAA applies to all forms."
        }
      },
      {
        "id": "kc2-3",
        "type": "multiple-choice",
        "question": "Your Quality Assurance supervisor pulls your ePCR from last week's cardiac arrest call to review protocol adherence and identify training opportunities. Does this require the patient's written authorization?",
        "options": [
          "Yes — any access to patient records requires written authorization",
          "Yes — QA reviews are not a permitted use under HIPAA",
          "No — this falls under Healthcare Operations (quality assessment and improvement activities)",
          "No — but only because the supervisor already had access to the system"
        ],
        "correctIndex": 2,
        "feedback": {
          "correct": "Correct! Quality assurance and improvement activities are explicitly included under Healthcare Operations — one of the three TPO categories. No patient authorization is required, though the Minimum Necessary Standard still applies (access only what's needed for the review).",
          "incorrect": "QA reviews fall under Healthcare Operations, one of the three TPO categories that don't require patient authorization. Quality assessment, performance evaluations, and training activities are all permitted operational uses of PHI — as long as access follows the Minimum Necessary Standard."
        }
      }
    ],
    "section3": [
      {
        "id": "kc3-1",
        "type": "multiple-choice",
        "question": "You're finishing a shift and notice your partner left an unlocked tablet with open ePCR records on the ambulance dashboard. What should you do?",
        "options": [
          "Leave it \u2014 your partner will handle it on their next shift",
          "Lock the tablet screen and secure it in the designated storage area",
          "Turn off the tablet and leave it on the dashboard",
          "Take the tablet home for safekeeping"
        ],
        "correctIndex": 1,
        "feedback": {
          "correct": "Correct! You should lock the screen and secure the device in its designated storage area. This applies both physical safeguards (securing the device) and technical safeguards (locking the screen) to protect PHI.",
          "incorrect": "The correct action is to lock the tablet screen and secure it in the designated storage area. Leaving PHI accessible \u2014 even between shifts \u2014 is a safeguard failure. Every crew member is responsible for protecting PHI."
        }
      },
      {
        "id": "kc3-2",
        "type": "multiple-choice",
        "question": "Which combination of safeguards best protects patient data on a mobile ePCR device used in the field?",
        "options": [
          "Strong password only",
          "Encryption, automatic screen lock, and strong password",
          "Keeping the device in the ambulance at all times",
          "Using a shared team login for convenience"
        ],
        "correctIndex": 1,
        "feedback": {
          "correct": "Correct! A layered approach \u2014 encryption (protects data if device is lost), automatic screen lock (prevents unauthorized viewing), and strong password (controls access) \u2014 provides comprehensive technical safeguards.",
          "incorrect": "The best protection is a layered approach: encryption protects data if the device is stolen, automatic screen lock prevents unauthorized viewing, and a strong password controls access. A single safeguard is never enough."
        }
      },
      {
        "id": "kc3-3",
        "type": "multiple-choice",
        "question": "While transporting a patient, their family member in the ambulance asks to see the ePCR screen to check what medications you've documented. What's the correct response?",
        "options": [
          "Show them the screen — family members have a right to see medical records",
          "Turn the screen toward them but cover the vitals section",
          "Politely explain that you can't share the ePCR and suggest they request records through proper channels after care is complete",
          "Let them take a photo of the screen for their personal records"
        ],
        "correctIndex": 2,
        "feedback": {
          "correct": "Correct! Family members don't have automatic access to medical records during care. The ePCR may also contain information from prior calls or system data they shouldn't see. Direct them to request records through your agency's proper channels after the call.",
          "incorrect": "You should politely decline. The ePCR isn't a patient-facing document — it may contain sensitive system data, and family members don't have automatic access during active care. Physical safeguards include positioning screens away from unauthorized viewers. Direct them to your agency's records request process."
        }
      }
    ],
    "section4": [
      {
        "id": "kc4-1",
        "type": "multiple-choice",
        "question": "An EMT posts on social media: 'Crazy night! Responded to a rollover on Highway 9 near Oak Street around 2 AM. The driver was in rough shape but we got them stabilized.' No name is mentioned. Is this a HIPAA violation?",
        "options": [
          "No \u2014 no patient name was used, so no PHI was disclosed",
          "No \u2014 it's just a general description of the EMT's work night",
          "Yes \u2014 the combination of location, time, and incident type could identify the patient",
          "Yes \u2014 but only if someone actually identifies the patient from the post"
        ],
        "correctIndex": 2,
        "feedback": {
          "correct": "Correct! Even without a name, the specific location, time, and incident details create a combination that could identify the patient \u2014 especially in a small community. HIPAA doesn't require someone to actually be identified; the potential for identification is enough.",
          "incorrect": "This IS a violation. The combination of specific location (Highway 9 near Oak Street), time (2 AM), and incident type (rollover) could identify the patient, especially in smaller communities. HIPAA protects against the potential for identification, not just actual identification."
        }
      },
      {
        "id": "kc4-2",
        "type": "multiple-choice",
        "question": "What is the key difference between accidentally viewing a patient record while searching for another patient versus deliberately looking up a neighbor's medical records out of curiosity?",
        "options": [
          "There is no difference \u2014 both are HIPAA violations",
          "The accidental viewing is not a violation; the deliberate lookup is a violation because there is no treatment, payment, or operations purpose",
          "The deliberate lookup is only a violation if you share what you found",
          "Neither is a violation as long as you have system access"
        ],
        "correctIndex": 1,
        "feedback": {
          "correct": "Correct! Incidental exposure during legitimate work is not a violation if reasonable safeguards are in place. However, deliberately accessing records without a TPO purpose \u2014 often called 'snooping' \u2014 is a clear HIPAA violation regardless of whether you share the information.",
          "incorrect": "Accidental viewing during legitimate work isn't a violation if safeguards are in place. But deliberately looking up records without a Treatment, Payment, or Operations purpose ('snooping') IS a violation \u2014 even if you never share what you found. Intent and purpose matter."
        }
      },
      {
        "id": "kc4-3",
        "type": "multiple-choice",
        "question": "Your crew responds to a dramatic multi-vehicle accident. A crew member takes a photo of the damaged vehicles from the roadside (no patients visible) and posts it to their personal Instagram with the caption 'Wild night on shift.' Is this a HIPAA concern?",
        "options": [
          "No — no patients are visible, so HIPAA doesn't apply",
          "No — personal social media accounts aren't covered by HIPAA",
          "Yes — scene photos with location details, license plates, or contextual clues can be combined to identify patients involved in the incident",
          "Yes — but only if someone comments and asks about the patients"
        ],
        "correctIndex": 2,
        "feedback": {
          "correct": "Correct! Even without visible patients, scene photos may contain HIPAA identifiers: license plates (vehicle identifiers), location markers, timestamps, and incident details that could identify who was involved. Additionally, most agencies have policies against scene photography beyond documentation purposes.",
          "incorrect": "Scene photos are risky even without visible patients. License plates are one of the 18 HIPAA identifiers, and location/time details combined with a public accident report can identify patients. HIPAA applies to YOU as a covered entity's workforce — your personal account doesn't create an exemption."
        }
      }
    ],
    "section5": [
      {
        "id": "kc5-1",
        "type": "multiple-choice",
        "question": "During a patient transfer, a printed patient care report falls out of the ambulance in a hospital parking lot. A bystander picks it up and hands it back to you. Which statement best describes your obligation?",
        "options": [
          "No action needed \u2014 you got the report back and no harm was done",
          "Shred the report and create a new one to eliminate the risk",
          "Report the incident to your supervisor because this is a potential breach that requires investigation, even though the report was returned",
          "Only report it if the bystander appeared to read the report"
        ],
        "correctIndex": 2,
        "feedback": {
          "correct": "Correct! Even though the report was returned, an unauthorized person had access to PHI. This is a potential breach that must be reported and investigated. The investigation will determine whether it qualifies as a reportable breach, but you are obligated to report it regardless of perceived harm.",
          "incorrect": "You must report this to your supervisor. An unauthorized person had access to PHI \u2014 that's a potential breach requiring investigation. It doesn't matter that the report was returned or whether the person read it. Your role is to report; the compliance team determines severity."
        }
      },
      {
        "id": "kc5-2",
        "type": "multiple-choice",
        "question": "What is the FIRST step you should take when you realize PHI may have been improperly disclosed?",
        "options": [
          "Contact the patient to apologize and explain what happened",
          "Immediately contain the situation (stop the disclosure, retrieve documents if possible) and notify your supervisor",
          "File a formal complaint with the Department of Health and Human Services",
          "Wait to see if anyone notices before taking action"
        ],
        "correctIndex": 1,
        "feedback": {
          "correct": "Correct! The first priority is containment — stop the ongoing disclosure and limit further exposure. Then immediately notify your supervisor. The investigation, patient notification, and HHS reporting (if required) come later in the process. Don't wait, and don't try to handle it alone.",
          "incorrect": "The first step is always to contain the situation and notify your supervisor. Stop the disclosure, retrieve documents if possible, and report immediately. Contacting the patient, filing with HHS, or waiting are all later steps (or wrong entirely). Your role is to contain and report — the compliance team handles the rest."
        }
      },
      {
        "id": "kc5-3",
        "type": "multiple-choice",
        "question": "You discover that a coworker accidentally emailed a patient care report to the wrong medical facility. The facility calls to report they received it and deleted it immediately. Does this need to be reported?",
        "options": [
          "No — the facility deleted it, so no harm was done",
          "No — accidental emails between healthcare facilities aren't breaches",
          "Yes — all potential breaches must be reported regardless of perceived harm; the compliance team will conduct a risk assessment to determine severity",
          "Only if the patient finds out and complains"
        ],
        "correctIndex": 2,
        "feedback": {
          "correct": "Correct! Every potential breach must be reported internally so the compliance team can conduct a proper risk assessment. Even though the receiving facility deleted the email, unauthorized access occurred. The four-factor risk assessment (nature of PHI, who accessed it, whether it was actually viewed, and mitigation steps) determines if it's a reportable breach — that's not your call to make.",
          "incorrect": "All potential breaches must be reported — period. Even if the data was deleted, an unauthorized disclosure occurred. The compliance team will conduct a four-factor risk assessment to determine if it's reportable. Your job is to report, not to assess severity. 'No harm done' is never a valid reason to skip reporting."
        }
      }
    ]
  },
  "finalAssessment": [
    {
      "id": "fa-1",
      "type": "multiple-choice",
      "question": "Which of the following is NOT one of the 18 HIPAA identifiers?",
      "options": [
        "Social Security number",
        "Blood type",
        "Email address",
        "Vehicle license plate number"
      ],
      "correctIndex": 1,
      "feedback": {
        "correct": "Correct! Blood type is clinical information, not one of the 18 identifiers. However, when blood type is linked TO an identifier (like a name), the combination becomes PHI.",
        "incorrect": "Blood type is clinical data, not one of the 18 HIPAA identifiers. The 18 identifiers include items like names, SSNs, email addresses, and even vehicle license plate numbers."
      }
    },
    {
      "id": "fa-2",
      "type": "multiple-choice",
      "question": "You're giving a verbal report over the radio to the receiving hospital: 'We're transporting a 45-year-old male from Elm Street with suspected MI, administering aspirin and nitro.' A family in the car next to you at a red light has their window down. Which forms of PHI are at risk in this scenario?",
      "options": [
        "None — radio transmissions are not considered PHI",
        "Only the electronic ePCR data, not the verbal radio communication",
        "The verbal radio transmission, the electronic ePCR record, and any paper run sheet — HIPAA covers all three forms",
        "Only the information overheard by the family, not the radio transmission itself"
      ],
      "correctIndex": 2,
      "feedback": {
        "correct": "Correct! HIPAA protects PHI in ALL forms — electronic (ePCR), verbal (radio transmission), and paper (run sheets). This scenario highlights that even routine radio communications contain PHI and should use safeguards like minimizing identifiers over the air.",
        "incorrect": "HIPAA covers PHI in ALL forms: electronic (ePCR systems), verbal (radio transmissions, conversations), and paper (printed run sheets). Radio traffic containing patient details IS PHI, and agencies should implement safeguards like encrypted channels and minimizing identifiers over the air."
      }
    },
    {
      "id": "fa-3",
      "type": "multiple-choice",
      "question": "The 'Minimum Necessary Standard' means that when using or disclosing PHI, you should:",
      "options": [
        "Never share any patient information under any circumstances",
        "Share only the minimum amount of PHI needed to accomplish the intended purpose",
        "Share all available information so the receiving party has complete context",
        "Only share PHI that the patient has specifically authorized"
      ],
      "correctIndex": 1,
      "feedback": {
        "correct": "Correct! The Minimum Necessary Standard requires limiting PHI use and disclosure to the minimum amount needed for the task. For example, if billing only needs the diagnosis code and patient ID, don't send the entire care report.",
        "incorrect": "The Minimum Necessary Standard requires you to limit PHI use and disclosure to only what is needed for the intended purpose. You don't withhold everything, but you don't over-share either."
      }
    },
    {
      "id": "fa-4",
      "type": "multiple-choice",
      "question": "Which of the following scenarios represents a permitted disclosure under the Treatment, Payment, or Operations (TPO) exception?",
      "options": [
        "Telling your spouse about an interesting call you had today",
        "Sending patient billing information to the insurance company for reimbursement",
        "Sharing a patient's story in an EMS training class using their real name",
        "Posting a dramatic rescue photo on the department's public Facebook page"
      ],
      "correctIndex": 1,
      "feedback": {
        "correct": "Correct! Sending billing information to an insurance company is a Payment disclosure \u2014 one of the three permitted TPO categories that don't require patient authorization.",
        "incorrect": "Sending billing information to an insurance company is a Payment disclosure, which is permitted under TPO without patient authorization. The other options involve unauthorized disclosures."
      }
    },
    {
      "id": "fa-5",
      "type": "multiple-choice",
      "question": "You receive a phone call from someone claiming to be a patient's spouse, asking about the patient's condition after a 911 call. What is the correct course of action?",
      "options": [
        "Provide the information since family members have a right to know",
        "Ask the caller for the patient's date of birth to verify their identity, then share",
        "Politely decline and explain that you cannot confirm or deny any patient information over the phone without proper authorization",
        "Transfer the call to your supervisor so they can decide"
      ],
      "correctIndex": 2,
      "feedback": {
        "correct": "Correct! You cannot verify a caller's identity or relationship over the phone, and you should not confirm or deny whether someone was even a patient. Direct them to the receiving hospital if appropriate.",
        "incorrect": "The correct response is to politely decline. You cannot verify identity or relationship over the phone. You should not even confirm whether the person was a patient. You may direct the caller to the receiving hospital."
      }
    },
    {
      "id": "fa-6",
      "type": "multiple-choice",
      "question": "Your agency is switching to a new ePCR system. During the transition, which action best demonstrates proper PHI safeguards?",
      "options": [
        "Keeping both old and new systems running indefinitely so no data is lost",
        "Printing all records from the old system as backup before switching",
        "Ensuring data is encrypted during transfer, access controls are set up in the new system, and old system data is securely archived or destroyed per retention policies",
        "Emailing all records to yourself as a personal backup"
      ],
      "correctIndex": 2,
      "feedback": {
        "correct": "Correct! Proper safeguards during a system transition include encrypted data transfer, configured access controls, and following retention/destruction policies for old data.",
        "incorrect": "The correct approach involves encryption during transfer, proper access controls in the new system, and secure handling of old data per retention policies. Personal copies, indefinite dual systems, and mass printing all create unnecessary PHI exposure."
      }
    },
    {
      "id": "fa-7",
      "type": "multiple-choice",
      "question": "Two scenarios: (A) A paramedic discusses a patient case with another paramedic in the station for quality improvement purposes. (B) The same paramedic discusses the same case at a restaurant where other diners might overhear. Which analysis is correct?",
      "options": [
        "Both are violations because patient cases should never be discussed verbally",
        "Neither is a violation because verbal discussions are not covered by HIPAA",
        "Scenario A may be permitted under Operations if conducted with reasonable safeguards; Scenario B violates the Minimum Necessary Standard and fails to safeguard PHI from incidental disclosure in a public setting",
        "Both are permitted as long as no patient name is used"
      ],
      "correctIndex": 2,
      "feedback": {
        "correct": "Correct! Quality improvement discussions fall under Healthcare Operations and can be permitted with proper safeguards. But the same conversation in a public restaurant fails to provide reasonable safeguards against incidental disclosure. Context matters.",
        "incorrect": "Scenario A may be permitted under Operations (quality improvement) with proper safeguards. Scenario B is problematic because a public restaurant doesn't provide reasonable safeguards against incidental disclosure. The setting and safeguards matter as much as the content."
      }
    },
    {
      "id": "fa-8",
      "type": "multiple-choice",
      "question": "A news reporter arrives at an accident scene and asks you about the patient's condition. You say, 'I can't share that information.' The reporter then asks a bystander who overheard your radio transmission about the patient. Which HIPAA concern should be analyzed here?",
      "options": [
        "The bystander violated HIPAA by sharing what they heard",
        "You violated HIPAA by using the radio where bystanders could hear",
        "The radio transmission itself isn't a violation if operationally necessary, but agencies should implement safeguards like encrypted channels and minimizing PHI in radio traffic to reduce incidental exposure",
        "No HIPAA concerns exist because the reporter obtained information from a non-covered entity"
      ],
      "correctIndex": 2,
      "feedback": {
        "correct": "Correct! Radio transmissions for operational purposes are permitted, but agencies should implement reasonable safeguards (encrypted channels, coded language, minimal PHI). The bystander isn't a covered entity, but the agency's duty is to minimize foreseeable exposure.",
        "incorrect": "Radio communication for operations is permitted, but agencies must implement reasonable safeguards to minimize incidental exposure \u2014 such as encrypted channels and limiting PHI in transmissions. The focus should be on what the covered entity (your agency) can control."
      }
    },
    {
      "id": "fa-9",
      "type": "multiple-choice",
      "question": "Rank these HIPAA violations from LEAST to MOST severe in terms of likely penalties:",
      "options": [
        "Accidentally faxing a PCR to the wrong number \u2192 Snooping on a celebrity's records \u2192 Selling patient data to a marketing company",
        "Selling patient data \u2192 Snooping on records \u2192 Accidental fax",
        "Snooping on records \u2192 Accidental fax \u2192 Selling patient data",
        "All violations carry equal penalties regardless of intent"
      ],
      "correctIndex": 0,
      "feedback": {
        "correct": "Correct! HIPAA penalties are tiered by knowledge and intent. An accidental fax (reasonable cause) carries lower penalties, unauthorized access (willful neglect) is more severe, and selling data (malicious intent/personal gain) carries the harshest criminal penalties \u2014 up to $250,000 and 10 years imprisonment.",
        "incorrect": "HIPAA penalties are tiered: accidental/reasonable cause violations carry the lowest penalties, willful neglect (like snooping) is more severe, and violations for personal gain (selling data) carry the harshest criminal penalties \u2014 up to $250,000 fine and 10 years in prison."
      }
    },
    {
      "id": "fa-10",
      "type": "multiple-choice",
      "question": "Your agency discovers that an employee has been accessing patient records of car accident victims and sharing information with a personal injury law firm in exchange for referral fees. Evaluate which response is most appropriate:",
      "options": [
        "Terminate the employee and consider the matter resolved internally",
        "Report to the supervisor only and let them handle it through normal HR channels",
        "Immediately report through GMR's Compliance Hotline (877-631-5722), preserve evidence, cooperate with the investigation, and notify HHS as this likely constitutes a criminal violation with malicious intent",
        "Issue a written warning and require the employee to complete additional HIPAA training"
      ],
      "correctIndex": 2,
      "feedback": {
        "correct": "Correct! This scenario involves willful, criminal HIPAA violations for personal gain. It requires immediate compliance reporting, evidence preservation, full investigation, and likely HHS notification. Internal discipline alone is insufficient for violations of this severity.",
        "incorrect": "This is a criminal HIPAA violation involving personal gain \u2014 the most serious category. It requires immediate compliance reporting through proper channels (GMR Compliance Hotline: 877-631-5722), evidence preservation, investigation, and HHS notification. Internal HR action alone is wholly insufficient."
      }
    }
  ]
};
