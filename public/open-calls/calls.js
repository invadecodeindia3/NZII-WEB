/* NZII OPEN CALLS: the one list for the whole website.
   The Open Calls microsite (this folder) and the main site (Collaborate page, Home pop-up, search) both read it,
   so a call added, changed or removed here shows up everywhere, and every count updates by itself.
   Text: the Round 2 call documents (Dec 2026), verbatim.

   To add a call: copy one entry in `calls`, give it a new `id` and the next `no`, and fill in its text.
   `doc`: the call's PDF ({ url, pages, kb }), or null. Round dates: 'YYYY-MM-DD', null while to be confirmed.

   Calls can close one by one. Add to a call, as needed:
     deadline: '2027-01-31'   its own last date (otherwise the round's `deadline` below applies);
                             it shows "Closing soon" in its last 14 days and "Closed" after it
     status: 'closed'         closes it now, whatever the date ('open' keeps it open)
   The home page, the Open calls filters, each call page, the Collaborate page and the Home pop-up all follow.

   Replacing a PDF: give the new file a new name (e.g. add the date) and change its url here. Files under /assets/
   are kept by browsers for a year, so a file replaced under the same name would keep showing the old copy. */
window.NZII_OPEN_CALLS = {
  round: 'Round 2',
  deadline: null,        /* EOI deadline, e.g. '2027-01-31T23:59:00+05:30' */
  decision: null,        /* shortlisting, e.g. '2027-03-01' */
  eoi: null,             /* the online EOI form address, once NZII sends it */
  commonDoc: { url: '/assets/docs/open-calls/NZII_RFN_Round_2_Open_Calls.pdf', pages: 13, kb: 502 },
  guidelinesDoc: { url: '/assets/docs/open-calls/NZII_RFN_General_Guidelines_1Dec2026.pdf', pages: 3, kb: 101 },
  /* the EOI form's questions (NZII, 10 Dec 2026): every 'EOI' on the site links here */
  eoiFormDoc: { url: '/assets/docs/open-calls/NZII_RFN_EOI_Form_10Dec2026.pdf', pages: 2, kb: 133 },
  /* the same in every call document */
  collaboration: "The invited academic collaborator will work with the NZII team to jointly refine the research scope, methodology, objectives and deliverables. A researcher (a new hire or the collaborator's PhD student) will be identified to undertake the research, with the arrangements for recruitment, institutional affiliation, funding and engagement at IIT Delhi guided by the framework outlined in the NZII Research Frontiers Network – General Guidelines.",
  howToApply: "Interested academic collaborators and research groups are invited to submit an Expression of Interest (EOI) through the online application form available on the NZII website. Applicants are requested to refer to the NZII Research Frontiers Network – General Guidelines for eligibility criteria, application requirements and the selection process.",
  calls: [
 {
  "id": "agent-based",
  "no": 1,
  "theme": "Agent-based modelling",
  "title": "Agent-Based Modelling of India’s Energy Transition",
  "lead": "Prof Kaveri Iychettira",
  "leadRole": "Associate Professor, School of Public Policy, IIT Delhi",
  "about": [
   "India’s transition towards a net-zero economy will involve investment and technology-adoption decisions by a diverse set of actors, including electricity generators, investors, financial institutions, policymakers, technology providers and consumers. These actors differ in their objectives, expectations, access to information and finance, risk perceptions, and responses to policy and market conditions. Their individual decisions and interactions can have important implications for the pace, direction and distribution of the energy transition.",
   "Conventional energy-system models typically represent the energy system through system-wide optimisation and aggregate decision-making. This research will explore an alternative approach by developing an agent-based model (ABM) of India’s energy system that explicitly represents heterogeneous actors and their decentralised decisions. The ABM could complement NZII's optimisation model by allowing analysis of the effects of behavioural and institutional factors.",
   "The study will investigate how investment and technology-adoption decisions made by different actors, under varying economic, financial, technological and policy conditions, interact to produce system-level energy-transition pathways. The model could incorporate behavioural decision-making under uncertainty, financing constraints, technological characteristics, policy interventions and interactions among different components of the energy system.",
   "The research will provide a framework to examine questions such as how access to finance influences technology adoption, how different policy instruments affect actor behaviour, how expectations and risk perceptions influence investment decisions, and how decentralised decisions can collectively shape India's transition towards net zero.",
   "The research is envisaged as a collaborative effort drawing on complementary expertise in agent-based modelling, energy systems, economics, finance, behavioural sciences and public policy. The work will contribute to the broader objective of NZII of developing transparent, open and reproducible tools for understanding alternative pathways for India's energy transition."
  ],
  "scopeIntro": [
   "You do not need to address every area below. You may propose to focus on one or a few areas, or on a related question that fits the theme."
  ],
  "scope": [
   [
    "Identification and Characterisation of Key Actors",
    "Identification of relevant actors in India's energy system and characterisation of their objectives, incentives, constraints, information access and decision-making processes."
   ],
   [
    "Development of the Agent-Based Modelling Framework",
    "Development of a framework representing heterogeneous actors and their interactions across electricity markets, financial markets, technology choices and policy environments."
   ],
   [
    "Behavioural Decision-Making",
    "Representation of investment, financing and technology-adoption decisions under uncertainty, incorporating factors such as bounded rationality, heterogeneous expectations, risk perceptions, learning and adaptive behaviour."
   ],
   [
    "Financing and Investment Dynamics",
    "Examination of how access to finance, cost of capital, financial risks, expected returns and financing constraints influence investment decisions and technology adoption."
   ],
   [
    "Technology Adoption and Policy Interactions",
    "Assessment of how technology costs, performance, policy instruments, regulations and institutional conditions influence technology choices and diffusion."
   ],
   [
    "Scenario Development and System-Level Outcomes",
    "Development of alternative economic, technological, financial and policy scenarios, and analysis of how decentralised decisions collectively shape energy-transition pathways."
   ],
   [
    "Empirical Validation, Robustness and Reproducibility",
    "Integration of relevant empirical data, calibration and sensitivity analysis where feasible, and development of transparent, well-documented and reproducible model code."
   ]
  ],
  "scopeOutro": [
   "These areas are indicative, not exhaustive. We welcome additional research questions, approaches and methods that would strengthen the work."
  ],
  "delivIntro": [
   "The outputs below are examples. The deliverables will match the areas you choose to focus on and will be agreed jointly with the NZII Academic Lead."
  ],
  "deliverables": [
   "Conceptual framework of key actors, their interactions and decision-making processes.",
   "Functional agent-based model of India's energy system, with documented decision rules.",
   "Database of empirical inputs, parameters and assumptions.",
   "Scenario analyses of alternative technology, investment, financing and policy conditions.",
   "Calibration, validation and sensitivity analyses.",
   "Open-source model code and documentation.",
   "Research papers, reports and presentations."
  ],
  "delivOutro": [
   "The specific outputs, milestones and timelines will be jointly determined by NZII and the academic collaborator based on the finalised research scope and work plan."
  ],
  "expertiseIntro": [
   "NZII invites expressions of interest from academic researchers or research groups with expertise in one or more of the following areas:"
  ],
  "expertise": [
   "Agent-based modelling and computational social sciences.",
   "Energy-system modelling and energy economics.",
   "Investment behaviour, financial markets and financing of energy transitions.",
   "Technology adoption and diffusion.",
   "Behavioural economics and decision sciences.",
   "Public policy, institutional analysis and regulatory frameworks."
  ],
  "expertiseOutro": [
   "Experience in developing computational models, working with empirical datasets and undertaking interdisciplinary research would be valuable.",
   "Expertise in all the areas listed above is NOT expected. Complementary expertise within a research group is encouraged."
  ],
  "doc": {
   "url": "/assets/docs/open-calls/NZII_RFN_Call_1_Agent_Based_Modelling.pdf",
   "pages": 3,
   "kb": 239
  }
 },
 {
  "id": "biodiversity",
  "no": 2,
  "theme": "Biodiversity",
  "title": "Modelling Multitaxa Habitat Suitability and Optimising Spatial Buffers for Long-Term Biodiversity Persistence",
  "lead": "Prof Rajarshi Dasgupta",
  "leadRole": "Associate Professor, School of Public Policy, IIT Delhi",
  "about": [
   "The Net Zero India Initiative (NZII) examines spatially resolved pathways for India's transition to net-zero emissions and their implications for development and sustainability, including land, water and biodiversity. Understanding these interlinkages requires assessing how changes in land use, environmental conditions and climate may affect habitats and biodiversity across the country.",
   "Biodiversity persistence depends on the availability, quality, configuration and connectivity of suitable habitats, as well as the ability of species to respond to changing environmental and climatic conditions. Conservation planning must therefore account for the differing habitat requirements and spatial distributions of multiple taxonomic groups, and anticipate how these may change under alternative future scenarios.",
   "Multitaxa species distribution modelling offers an approach to assessing habitat suitability across species and taxonomic groups within a common analytical framework. Integration of these predictions with environmental and climate scenarios can help identify changes in habitat suitability, connectivity and areas of conservation importance. Spatial optimisation of habitat buffers around priority habitats can further support the identification of configurations that improve habitat representation and connectivity.",
   "This call seeks to develop an integrated, spatially explicit and reproducible modelling framework to assess multitaxa habitat suitability, landscape connectivity and potential habitat-buffer configurations across India. The resulting analysis is expected to contribute biodiversity-sensitive spatial evidence to NZII's assessment of long-term sustainability under changing environmental and climatic conditions."
  ],
  "scopeIntro": [
   "You do not need to address every area below. You may propose to focus on one or a few areas, or on a related question that fits the theme."
  ],
  "scope": [
   [
    "Multitaxa Species Distribution Modelling",
    "Development and validation of a modelling approach to assess habitat suitability across selected species and taxonomic groups, integrating biodiversity records with relevant environmental and spatial predictors."
   ],
   [
    "Baseline and Scenario-based Habitat Suitability",
    "Assessment of habitat suitability under baseline conditions and selected alternative environmental and climate scenarios, including potential changes in habitat persistence, loss, gain and spatial redistribution."
   ],
   [
    "Identification of Priority Habitats",
    "Identification of areas of shared habitat importance across selected taxonomic groups, considering habitat suitability, representation and other relevant ecological characteristics."
   ],
   [
    "Landscape Connectivity Assessment",
    "Analysis of habitat fragmentation, ecological connections and connectivity among priority habitats under baseline and alternative scenarios, using appropriate spatial indicators and methods."
   ],
   [
    "Spatial Optimisation of Habitat Buffers",
    "Development and comparison of alternative spatial buffer configurations around priority habitats, with the objective of improving habitat representation, connectivity and long-term conservation value."
   ],
   [
    "Scenario Comparison and Uncertainty Assessment",
    "Comparison of habitat suitability, connectivity and buffer priorities across alternative environmental and climate scenarios, including assessment of model performance, assumptions and uncertainties."
   ],
   [
    "Reproducibility and Spatial Planning Applications",
    "Development of transparent and reproducible geospatial workflows and biodiversity-sensitive spatial outputs that can inform conservation planning and NZII's broader spatial analysis."
   ]
  ],
  "scopeOutro": [
   "These areas are indicative, not exhaustive. We welcome additional research questions, approaches and methods that would strengthen the work."
  ],
  "delivIntro": [
   "The outputs below are examples. The deliverables will match the areas you choose to focus on and will be agreed jointly with the NZII Academic Lead."
  ],
  "deliverables": [
   "Validated, reproducible multitaxa species distribution modelling workflow.",
   "Habitat suitability maps under baseline and selected environmental and climate scenarios.",
   "Maps of priority habitats across selected taxonomic groups.",
   "Landscape connectivity maps and metrics, compared across scenarios.",
   "Optimised habitat-buffer configurations and associated spatial priorities.",
   "Geospatial datasets and maps for conservation planning and NZII's spatial assessments.",
   "Open-source code, datasets (where permissible) and documentation, in line with Schmidt Sciences' requirements."
  ],
  "delivOutro": [
   "The specific outputs, milestones and timelines will be jointly determined by NZII and the academic collaborator based on the finalised research scope and work plan."
  ],
  "expertiseIntro": [
   "NZII is interested in engaging academic researchers or research groups with expertise in one or more of the following areas:"
  ],
  "expertise": [
   "Species distribution modelling and ecological or habitat modelling.",
   "Biodiversity informatics and biodiversity data analysis.",
   "GIS, remote sensing and spatial statistics.",
   "Landscape ecology, habitat fragmentation and connectivity analysis.",
   "Conservation planning and spatial prioritisation.",
   "Optimisation methods and multi-criteria spatial analysis.",
   "Environmental and climate scenario analysis.",
   "R or Python and reproducible geospatial modelling workflows."
  ],
  "expertiseOutro": [
   "Expertise in all the areas listed above is NOT expected. Complementary expertise within a research group is encouraged."
  ],
  "doc": {
   "url": "/assets/docs/open-calls/NZII_RFN_Call_2_Biodiversity_Habitat.pdf",
   "pages": 3,
   "kb": 244
  }
 },
 {
  "id": "capital",
  "no": 3,
  "theme": "Capital mobilisation",
  "title": "Modelling Capital Mobilisation for India's Energy Transition",
  "lead": "Prof Kaveri Iychettira",
  "leadRole": "Associate Professor, School of Public Policy, IIT Delhi",
  "about": [
   "Net-zero transitions are particularly capital-intensive, involving technologies with higher upfront capital costs but typically lower operating costs than conventional energy systems. India's transition to net-zero emissions will require substantial investment in large-scale energy and industrial infrastructure, including clean energy generation, electricity transmission and distribution, energy storage, and infrastructure for industrial decarbonisation. While significant financial capital is expected to be available for the global net-zero transition, a potential mismatch remains between the investment requirements of these transitions and the risk-return expectations of conventional sources of finance.",
   "Conventional energy-system models typically represent the energy system through system-wide optimisation and aggregate decision-making, assuming perfect coordination across sectors and supply chains and frictionless allocation of capital and resources. In practice, infrastructure investments involve multiple actors with differing investment objectives, risk perceptions, financing constraints and decision-making processes. These factors can influence the timing, scale and sequencing of investments and the pace of infrastructure development.",
   "This call seeks to examine NZII's transition pathways from the perspective of capital mobilisation and allocation for large-scale energy and industrial infrastructure. The research will focus on estimating infrastructure investment requirements, understanding investment timelines and sequencing, assessing the distribution of investment across sectors and regions, and evaluating financing options. It will also examine potential sources of domestic and international capital and policy approaches to align investment risks with the requirements and risk profiles of different capital providers.",
   "The scope is limited to capital investments in large-scale infrastructure and associated industrial facilities and supply chains. It does not include demand-side investments in end-use technologies or consumer assets, such as electric vehicles, household appliances or other consumer-level technology adoption."
  ],
  "scopeIntro": [
   "You do not need to address every area below. You may propose to focus on one or a few areas, or on a related question that fits the theme."
  ],
  "scope": [
   [
    "Capital Requirements for Large-scale Infrastructure Transitions",
    "Estimation of investment requirements for infrastructure associated with NZII's envisioned transition pathways, including clean energy generation, transmission and distribution networks, energy storage, hydrogen infrastructure, industrial decarbonisation facilities and associated supply chains. This may include assessment of investment requirements across sectors, technologies, states and time periods."
   ],
   [
    "Infrastructure Investment Decision-making and Capital Allocation",
    "Assessment of the differences between modelled investment pathways and real-world infrastructure development, particularly the implications of investment sequencing, path dependency, project development timelines, coordination challenges and constraints on capital allocation."
   ],
   [
    "Assessment of Capital Sources and Financing Options",
    "Evaluation of potential domestic and international sources of capital, including equity and debt financing, and the respective roles of public and private capital in financing large-scale energy and industrial infrastructure. This may also include an assessment of different financing instruments and mechanisms to mobilise capital for the energy transition."
   ],
   [
    "Policy Options and Investment Risk",
    "Assessment of policy and regulatory options to align the risk profiles of infrastructure projects with the requirements of different capital providers, with a view to increasing the availability of capital and reducing the cost of financing."
   ],
   [
    "Infrastructure Investment Risks and Supply-chain Financing",
    "Examination of investment risks arising from technology choices, infrastructure dependencies, project execution, market uncertainties and supply-chain constraints, and their implications for financing large-scale infrastructure development."
   ]
  ],
  "scopeOutro": [
   "These areas are indicative, not exhaustive. We welcome additional research questions, approaches and methods that would strengthen the work."
  ],
  "delivIntro": [
   "The outputs below are examples. The deliverables will match the areas you choose to focus on and will be agreed jointly with the NZII Academic Lead."
  ],
  "deliverables": [
   "Estimates of investment requirements for large-scale clean energy and industrial infrastructure over time, disaggregated by sector, state and technology, including the sequencing and distribution of investments.",
   "Assessment of potential domestic and international sources of capital, financing structures and policy options to mobilise investment and reduce the cost of capital for large-scale infrastructure projects.",
   "Analysis of infrastructure investment risks, financing gaps and potential interventions to facilitate capital allocation in line with NZII's transition pathways.",
   "Open-source code, datasets (where permissible) and documentation, in line with Schmidt Sciences' requirements."
  ],
  "delivOutro": [
   "The specific outputs, milestones and timelines will be jointly determined by NZII and the academic collaborator based on the finalised research scope and work plan."
  ],
  "expertiseIntro": [
   "NZII is interested in engaging academic researchers or research groups with expertise in one or more of the following areas:"
  ],
  "expertise": [
   "Energy and climate finance.",
   "Infrastructure investment and project development.",
   "Financial risk assessment and cost of capital.",
   "Capital markets and domestic and international sources of finance.",
   "Energy-system modelling and infrastructure planning.",
   "Industrial decarbonisation and infrastructure economics.",
   "Public policy and regulation for reducing investment risk.",
   "Infrastructure financing mechanisms and project finance."
  ],
  "expertiseOutro": [
   "Expertise in all the areas listed above is NOT expected. Complementary expertise within a research group is encouraged."
  ],
  "doc": {
   "url": "/assets/docs/open-calls/NZII_RFN_Call_3_Capital_Mobilisation.pdf",
   "pages": 3,
   "kb": 236
  }
 },
 {
  "id": "employment",
  "no": 4,
  "theme": "Employment",
  "title": "Modelling Employment Shifts in India's Energy Transition",
  "lead": "Prof Kaveri Iychettira",
  "leadRole": "Associate Professor, School of Public Policy, IIT Delhi",
  "about": [
   "The Net Zero India Initiative (NZII) examines spatially resolved energy transition pathways for achieving India's net-zero emissions target by 2070, alongside their implications for development, including employment, health, energy access and equity. As India transitions towards a net-zero economy, changes in energy technologies and infrastructure are expected to reshape labour markets and employment structures across regions and sectors.",
   "While renewable energy deployment has generated significant employment opportunities, these opportunities and associated job displacements are likely to be unevenly distributed. Existing studies largely provide aggregate employment estimates, with limited insights into spatial and supply-chain-level dynamics, the stages of technology life cycles at which employment is generated or displaced, and the distributional implications for the workforce.",
   "This call seeks to bridge these gaps by combining NZII's high-resolution spatial energy system modelling with empirical and sectoral employment analysis. The objective is to develop a spatially and temporally differentiated assessment of net employment shifts across energy technologies and allied sectors in India over the period FY 2026–2071. The analysis should also examine the implications for job quality, skills, workforce composition and gender, generating granular and policy-relevant insights into the employment dimensions of India's energy transition."
  ],
  "scopeIntro": [
   "You do not need to address every area below. You may propose to focus on one or a few areas, or on a related question that fits the theme."
  ],
  "scope": [
   [
    "Estimation of Employment Shifts",
    "Assessment of employment creation and displacement associated with changes in energy technologies and allied sectors, including the estimation of net employment shifts across India's energy transition pathways."
   ],
   [
    "Spatial and Temporal Distribution of Employment",
    "Mapping of employment shifts across regions and over time (FY 2026–2071), to understand the geographical and temporal distribution of job creation and displacement."
   ],
   [
    "Life-cycle and Supply-chain Employment Analysis",
    "Assessment of employment across different stages of technology life cycles, including manufacturing, construction, operation and maintenance (O&M), and decommissioning, as well as associated supply chains."
   ],
   [
    "Job Quality and Skills Requirements",
    "Examination of the nature and quality of employment opportunities, changing skill requirements and potential implications for workforce composition across energy technologies and sectors."
   ],
   [
    "Distributional and Gender Dimensions",
    "Assessment of how employment opportunities and displacements may be distributed across population groups, including gender-related differences and implications for workforce participation."
   ],
   [
    "Integration with NZII Modelling Framework",
    "Identification of relevant employment data, estimation approaches and linkages with NZII's spatial energy system modelling outputs to enable consistent assessment of employment implications across transition pathways."
   ],
   [
    "Scenario Analysis and Policy Implications",
    "Comparative assessment of employment outcomes across relevant energy transition pathways, including the identification of regional and sectoral patterns that may inform workforce planning and policy responses."
   ]
  ],
  "scopeOutro": [
   "These areas are indicative, not exhaustive. We welcome additional research questions, approaches and methods that would strengthen the work."
  ],
  "delivIntro": [
   "The outputs below are examples. The deliverables will match the areas you choose to focus on and will be agreed jointly with the NZII Academic Lead."
  ],
  "deliverables": [
   "Methodology for estimating job creation, displacement and net employment shifts.",
   "Employment estimates by region and over time (FY 2026–2071).",
   "Employment analysis across technology life-cycle stages and supply chains.",
   "Assessment of job quality and skills requirements.",
   "Distributional and gender analysis of employment outcomes.",
   "Comparison of employment outcomes across NZII pathways, with policy insights.",
   "Open-source code, datasets (where permissible) and documentation, in line with Schmidt Sciences' requirements."
  ],
  "delivOutro": [
   "The specific outputs, milestones and timelines will be jointly determined by NZII and the academic collaborator based on the finalised research scope and work plan."
  ],
  "expertiseIntro": [
   "NZII is interested in engaging academic researchers or research groups with expertise in one or more of the following areas:"
  ],
  "expertise": [
   "Employment modelling, labour economics and labour-market analysis.",
   "Energy economics and energy-system modelling.",
   "Employment estimation across energy technologies and industrial sectors.",
   "Input-output analysis and supply-chain assessment.",
   "Spatial and regional economic analysis.",
   "Skills, workforce transitions and job quality assessment.",
   "Gender and distributional analysis of employment.",
   "Quantitative methods, econometrics and analysis of employment datasets."
  ],
  "expertiseOutro": [
   "Expertise in all the areas listed above is NOT expected. Complementary expertise within a research group is encouraged."
  ],
  "doc": {
   "url": "/assets/docs/open-calls/NZII_RFN_Call_4_Employment_Shifts.pdf",
   "pages": 3,
   "kb": 249
  }
 },
 {
  "id": "equity",
  "no": 5,
  "theme": "Sub-national equity",
  "title": "Quantifying Equity Across Sub-national Levels in Net Zero India Scenarios",
  "lead": "Prof Kaveri Iychettira",
  "leadRole": "Associate Professor, School of Public Policy, IIT Delhi",
  "about": [
   "The Net Zero India Initiative (NZII) examines development-compatible pathways for India's transition to net-zero emissions, considering the interlinkages between mitigation, development, sustainability and equity. These interlinkages are explored through three scenarios: Development-oriented, Mitigation-oriented and Synergistic, each reflecting different assumptions about how the costs, benefits and opportunities of the transition are distributed across regions and socio-economic groups.",
   "The equity dimensions in these scenarios are currently articulated through qualitative narratives. These cover access to essential services such as education, healthcare, clean energy and public transport; thermal comfort and appliance penetration; regional and socio-economic differences in energy consumption; and the implications of infrastructure development and renewable energy deployment.",
   "A key research challenge is to translate these qualitative assumptions into quantitative and potentially spatially differentiated estimates for integration into NZII's modelling framework. This requires a conceptually grounded approach to defining equity, identifying what is distributed, across whom, and according to which principles and measures.",
   "This call seeks to develop a transparent, robust and reproducible methodology to quantify equity across relevant demand sectors, states, rural and urban areas, and household expenditure groups, as appropriate. The framework should enable comparison of equity outcomes across NZII scenarios and remain adaptable as the modelling framework evolves."
  ],
  "scopeIntro": [
   "You do not need to address every area below. You may propose to focus on one or a few areas, or on a related question that fits the theme."
  ],
  "scope": [
   [
    "Conceptualisation of Equity",
    "Identification of relevant dimensions of equity, including what is distributed (e.g. energy access, consumption, thermal comfort, employment, costs and environmental burdens), across whom (e.g. income groups, rural and urban populations, states and regions), and according to which principles. Consideration of their relevance to the three NZII scenarios."
   ],
   [
    "Selection of Equity Measures",
    "Assessment of suitable indicators and measures, including the Theil index and other relevant measures, considering their conceptual suitability, data requirements, and ability to capture between-group and within-group inequalities across sectors and spatial scales."
   ],
   [
    "Quantification of Scenario Assumptions",
    "Development of methods to translate qualitative equity assumptions into quantitative national-level parameters, indicators or constraints, including assumptions relating to access, consumption, affordability, service provision and distribution of costs and benefits."
   ],
   [
    "Sub-national Disaggregation",
    "Development of approaches for estimating differentiated outcomes across states, rural and urban areas, and household expenditure groups. Consideration of data availability, limitations and the implications of aggregation for capturing within-group inequalities."
   ],
   [
    "Sectoral Application",
    "Examination of the application of equity dimensions and measures across relevant NZII demand sectors, including:",
    [
     [
      "Residential and buildings",
      "Assessment of appliance penetration, access to energy services and thermal comfort across regions and socio-economic groups."
     ],
     [
      "Transport",
      "Assessment of access to public and private transport, passenger-kilometres and their distribution across population groups."
     ],
     [
      "Industry",
      "Assessment of regional energy demand and implications for the competitiveness of micro, small and medium enterprises (MSMEs)."
     ]
    ]
   ],
   [
    "Integration with NZII Modelling Framework",
    "Identification of model inputs, relationships, allocation procedures and data requirements for incorporating equity parameters into the NZII demand model. Where feasible, exploration of distributional outcomes from the supply-side model, such as the regional distribution of costs, infrastructure and land requirements."
   ],
   [
    "Scenario Analysis, Robustness and Reproducibility",
    "Application of the methodology to selected NZII scenarios and assessment of the sensitivity of results to alternative equity principles, measures, assumptions and datasets. Documentation of uncertainties and limitations, including dimensions such as procedural and intergenerational equity that may not be adequately captured through quantitative modelling."
   ]
  ],
  "scopeOutro": [
   "These areas are indicative, not exhaustive. We welcome additional research questions, approaches and methods that would strengthen the work."
  ],
  "delivIntro": [
   "The outputs below are examples. The deliverables will match the areas you choose to focus on and will be agreed jointly with the NZII Academic Lead."
  ],
  "deliverables": [
   "Framework defining equity dimensions, distributional groups, spatial scales and principles.",
   "Methodology for translating qualitative scenario assumptions into national and sub-national parameters.",
   "Sub-national indicators and datasets for states, rural and urban areas, and household expenditure groups.",
   "Documentation for integrating equity parameters into NZII models.",
   "Application of the methodology to selected NZII scenarios.",
   "Sensitivity and robustness analysis.",
   "Open-source code, datasets (where permissible) and documentation, in line with Schmidt Sciences' requirements."
  ],
  "delivOutro": [
   "The specific outputs, milestones and timelines will be jointly determined by NZII and the academic collaborator based on the finalised research scope and work plan."
  ],
  "expertiseIntro": [
   "NZII is interested in engaging academic researchers or research groups with expertise in one or more of the following areas:"
  ],
  "expertise": [
   "Distributional equity, inequality measurement and theories of justice.",
   "Energy economics and energy demand modelling.",
   "Socio-economic, spatial and regional analysis.",
   "Econometrics, statistical modelling and quantitative methods.",
   "Energy access, infrastructure and service distribution.",
   "Analysis of Indian household, state-level and rural/urban datasets.",
   "Energy-system modelling or integrated assessment modelling."
  ],
  "expertiseOutro": [
   "Expertise in all the areas listed above is NOT expected. Complementary expertise within a research group is encouraged."
  ],
  "doc": {
   "url": "/assets/docs/open-calls/NZII_RFN_Call_5_Sub_national_Equity.pdf",
   "pages": 3,
   "kb": 247
  }
 },
 {
  "id": "open-topic",
  "no": 6,
  "theme": "Open topic",
  "title": "Open Topic",
  "lead": null,
  "leadNote": "To be assigned according to the proposed topic.",
  "about": [
   "NZII's overall objective is to envision development-enhancing pathways to mitigation for India: pathways that reduce emissions while also improving development outcomes such as energy access, employment, health and equity.",
   "Calls 1 to 5 address selected questions within this agenda. This open call invites academic collaborators to propose their own research topics, in any discipline, that would advance NZII's objective, including topics not covered by the thematic calls.",
   "Every proposal must justify how the proposed research links to NZII's objective, and set out a feasible scope and methodology for achieving it. EOIs will be assessed first on the strength of this link and the feasibility of the proposed approach."
  ],
  "eoiIntro": [
   "In addition to the requirements in the General Guidelines, your EOI should set out:"
  ],
  "eoi": [
   "The research question and why it matters for India's transition to net zero.",
   "How the research links to NZII's objective of envisioning development-enhancing pathways to mitigation for India.",
   "How it could connect to or strengthen NZII's existing models, scenarios, data or analysis.",
   "A feasible scope and methodology, including the data you would use.",
   "How it differs from or complements the thematic calls (Calls 1 to 5)."
  ],
  "delivIntro": [
   "Deliverables will depend on the proposed topic and will be agreed jointly with the NZII Academic Lead. As in the thematic calls, they are expected to include open-source code, datasets (where permissible) and documentation, in line with Schmidt Sciences' requirements."
  ],
  "deliverables": [],
  "delivOutro": [],
  "expertiseIntro": [
   "Applicants should have expertise relevant to their proposed topic. Interdisciplinary proposals, and proposals from research groups with complementary expertise, are welcome."
  ],
  "expertise": [],
  "expertiseOutro": [],
  "openTopic": true,
  "doc": {
   "url": "/assets/docs/open-calls/NZII_RFN_Call_6_Open_Topic.pdf",
   "pages": 2,
   "kb": 137
  }
 }
]
};
