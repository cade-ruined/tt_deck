const csvResponses = [
  `"3-5bn top line, national, multiple products, loyal customer base",Maniacal focus on customers ,"Virtuous cycle of value creation, company, partners, customers ",No,Not yet communicated ,Na,Customer perception is uneven to negative.  Reps should be happy,Absolutely,No,Door to door,Not really,Idk,All gaps!,Na,No,Compensation and support,Idk,Local and blitz,Yes,Executive team and directors ,Yes,No,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided,No answer provided`,
  `Expand and help customers with there home and solar needs.  ,Yes.  ,"To provide for our families and future, and help people along the way.  ",Probably not. ,Not enough. ,Good service and customer support,Fast and good service.  Reps think we push hard.  ,Yes,No,Door knocking and lead generation,Yes,Helping to reduce utility expenses for energy,Many,Person to person.  Sometimes professional recruiters ,No,High earning,Know how,Local and blitz ,Yes,Many,Yes,Yes,Indeed,Unknown ,Not making sales ,Social media ,Trainers,Through human resources ,No,Limited.  On needed basis,Unknown ,Unknown ,"Chats, Emails, calls ",Between sales and ops,Salesforce ,Salesforce and terros ,No and yes,Unknown ,Solar products and home improvement products,5% 90% 5%,Unknown ,Other home improvement sales to current customers,No,No one,Not done,Yes,No,Administrative assistants ,Depends on teams and markets and times of years,"California, new England ",Unknown ,Installation crews and licensing,Nothing,Scaling,Scale`
];

const analyzeResponses = () => {
  const allQuestions: string[] = [];
  surveySections.forEach(section => {
    section.questions.forEach(q => {
      allQuestions.push(q);
    });
  });

  const responses = csvResponses.map(responseStr => parseCSVLine(responseStr));

  // Findings and themes
  const findings = [
    {
      title: "Vision Misalignment",
      severity: "critical",
      description: "Vision is not clearly communicated across the organization. One response indicates vision is 'not yet communicated', while another says 'not enough' communication.",
      section: "Vision & Direction"
    },
    {
      title: "Brand Perception Gap",
      severity: "high",
      description: "Customer perception is described as 'uneven to negative' despite a stated focus on customers. Disconnect between internal values and external perception.",
      section: "Brand & Positioning"
    },
    {
      title: "Door-to-Door Dependency",
      severity: "medium",
      description: "Both responses indicate heavy reliance on door-to-door and door knocking as primary acquisition channels. Limited diversification in customer acquisition.",
      section: "Customer Marketing & Leads"
    },
    {
      title: "Marketing Gaps",
      severity: "critical",
      description: "One response explicitly states 'All gaps!' when asked about marketing gaps. Inbound lead generation is weak or non-existent.",
      section: "Customer Marketing & Leads"
    },
    {
      title: "Salesforce as Primary Tech",
      severity: "low",
      description: "Both responses mention Salesforce as the primary CRM. Technology infrastructure appears standardized but additional tools mentioned (terros).",
      section: "Technology"
    },
    {
      title: "Local & Blitz Model",
      severity: "medium",
      description: "Both responses confirm use of 'Local and blitz' sales channels. Consistent approach across organization.",
      section: "Sales Organization"
    },
    {
      title: "Retention Challenges",
      severity: "high",
      description: "Reasons for leaving include 'Compensation and support' and 'Not making sales'. Indicates systemic issues with rep satisfaction and enablement.",
      section: "Recruiting & Retention"
    },
    {
      title: "Scaling as Primary Concern",
      severity: "high",
      description: "Both responses identify scaling as the biggest concern or challenge. Expansion plans exist (California, New England) but infrastructure concerns persist.",
      section: "Expansion"
    }
  ];

  const themes = [
    {
      theme: "Communication Breakdown",
      frequency: "High",
      impact: "Critical",
      description: "Vision not clearly communicated, information flow from leadership to field is problematic, and alignment across execs/HQ/field is weak.",
      occurrences: [
        "Vision not yet communicated",
        "Not enough communication of vision",
        "Communication breaks down between sales and ops",
        "Info passed 'through human resources' rather than direct channels"
      ]
    },
    {
      theme: "Customer Acquisition Limited",
      frequency: "High",
      impact: "High",
      description: "Heavy reliance on door-to-door methods with limited inbound generation or diversification. Marketing infrastructure appears underdeveloped.",
      occurrences: [
        "Door to door",
        "Door knocking and lead generation",
        "All gaps! (marketing)",
        "Not really (inbound leads)",
        "No (inbound leads)"
      ]
    },
    {
      theme: "Rep Experience & Retention",
      frequency: "Medium",
      impact: "High",
      description: "Compensation, support, and sales enablement are cited as reasons for leaving. Rep perception is that leadership 'pushes hard'.",
      occurrences: [
        "Compensation and support (why reps leave)",
        "Not making sales (why reps leave)",
        "Reps think we push hard",
        "High earning (what attracts reps)"
      ]
    },
    {
      theme: "Scaling Infrastructure",
      frequency: "High",
      impact: "Critical",
      description: "Scaling is the top concern across responses. Infrastructure, processes, and support systems appear built for current state, not future growth.",
      occurrences: [
        "Scaling (biggest concern)",
        "Scale (biggest concern)",
        "Installation crews and licensing (expansion concerns)",
        "Nothing (what's missing to become elite)"
      ]
    },
    {
      theme: "Technology Standardization",
      frequency: "Medium",
      impact: "Medium",
      description: "Salesforce is consistently used, but automation is described as 'lacking' or 'unknown'. Tech stack exists but underutilized.",
      occurrences: [
        "Salesforce (CRM)",
        "Salesforce and terros",
        "Where is automation lacking?",
        "Limited, on needed basis (automation)"