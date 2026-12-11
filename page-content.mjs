export const pageContent = new Map([
  ['/', {
    title: 'From concept to operational readiness',
    intro: 'A rig or offshore package can be complete in the yard and still face delays at installation if its weight, utilities, access and handover requirements were assessed separately. Rossi Energy brings those decisions into the same project scope.',
    topics: [
      ['Define the operating case', 'Start with the asset type, duty, location and project schedule. Identify which assumptions affect deck loads, equipment selection, transport, field access and commissioning. Resolve high-impact unknowns before the project commits to fabrication or procurement.'],
      ['Manage the interfaces', 'Carry equipment envelopes, utility loads, inspection requirements and transport limits into vendor and fabrication packages. Assign responsibility for each connection point so changes can be assessed across disciplines.'],
      ['Prepare for acceptance', 'Plan handover by system. Drawings, inspection records, test evidence and outstanding work should be traceable to the equipment or work package they cover. This gives operations a basis for deciding what is ready for its next stage.']
    ],
    links: [['/capabilities', 'Compare engineering services'], ['/contact', 'Prepare a project inquiry']]
  }],
  ['/about', {
    title: 'How we work with project teams',
    intro: 'Rossi Energy supports asset owners, EPC teams and marine partners at the points where several contractors contribute to one operating system. The scope can cover a defined package, a particular project stage or coordination across a broader program.',
    topics: [
      ['Owner and operator teams', 'Start with the operating requirement and the decisions the owner must make. An interface register can identify decisions on equipment selection, maintenance access, applicable design criteria and transfer of asset records well ahead of handover.'],
      ['Contractors and specialist partners', 'Agree the scope boundary before pricing. Identify design inputs supplied by each party, owner-furnished equipment, review authority and sign-off responsibilities. Where a package passes between contractors, the transfer should include a revision-controlled set of drawings and records.'],
      ['Governance and reporting', 'A useful progress review separates physical progress from outstanding approvals and constraints. Track schedule-critical interfaces, approved changes, inspection release points and decisions still required of the client in the same reporting cycle.'],
      ['Work in existing facilities', 'Brownfield projects begin with questions about the existing asset. Check the available drawings against site conditions, plan tie-ins around operating restrictions and identify which activities require a shutdown or an approved isolation window.']
    ],
    questions: [
      ['Can the work be scoped as a single package?', 'Yes. A request can focus on one deliverable or stage, such as fabrication support, a procurement package, or installation readiness. Identify client-provided data and decisions needed from other parties so the package can be priced and scheduled.']
    ]
  }],
  ['/capabilities', {
    title: 'Select the scope by project need',
    intro: 'The right starting point depends on the decision your team needs to make, the maturity of the design and the interfaces still open. Use the capabilities above to identify a lead discipline and the adjacent teams it needs to work with.',
    topics: [
      ['Newbuild or modernization', 'Begin with rig construction when the priority is structural fabrication, deck modification or installation of a modular drilling package. For a retrofit, share existing drawings, operating restrictions and the condition of the structure where new loads or connections are planned.'],
      ['Drilling or production campaign', 'Begin with upstream operations when the project depends on equipment readiness, wellhead compatibility, contractor sequencing or production surveillance. The work may require fabrication support for deck arrangements and marine support for mobilization.'],
      ['Facility or pipeline package', 'Begin with EPC when the scope spans design, purchasing, construction and turnover. Define the facility boundaries, owner-supplied systems and whether the tender includes commissioning support.'],
      ['Offshore installation or tie-in', 'Begin with subsea and marine engineering when vessel capability, weather exposure or interfaces between equipment and installation contractors determine the schedule. Provide the latest asset geometry, weight information and installation assumptions.']
    ],
    questions: [
      ['Can one inquiry cover multiple disciplines?', 'Yes. Identify the lead scope, the packages that overlap and any dates or decisions already fixed by others. That gives the project team a starting point for allocating responsibilities and estimating the work.'],
      ['What if the design is still at concept stage?', 'Send the operating objective, known constraints and the decision the concept study must support. The scope can then identify the inputs to verify before detailed engineering or tendering.']
    ]
  }],
  ['/rig-construction', {
    title: 'Fabrication scope and acceptance records',
    intro: 'A construction package translates the design into work that can be fabricated, inspected, transported and installed. The required records depend on the structure’s duty, the client specification and the applicable approval regime.',
    topics: [
      ['Structural steel and outfitting', 'Break the structure into assemblies that fit yard handling and installation limits. Sequence structural members, access steel, supports and penetrations against the outfitting plan so later work does not block weld access or inspection.'],
      ['Equipment and module integration', 'Coordinate equipment footprints, mounting interfaces, lift clearances and utility connections before release to fabrication. For a modular drilling package, include access for pipe handling and for removal of major components during maintenance.'],
      ['Inspection and traceability', 'Agree the inspection and test plan, material certification requirements, weld records and survey points. Record deviations against the affected assembly and obtain the required disposition before acceptance.'],
      ['Loadout and turnover', 'Confirm the latest weight and center-of-gravity information, temporary supports, handling details and delivery sequence. The turnover package can include as-built drawings, material traceability, inspection reports and outstanding-work registers.']
    ],
    questions: [
      ['What information is needed for a fabrication estimate?', 'Provide the available arrangement drawings, material basis, expected inspection regime, delivery location and required date. For modifications, include known access limitations and the extent of any dimensional survey.'],
      ['How are newbuilds and upgrades scoped differently?', 'A newbuild starts with the operating envelope and agreed design inputs. An upgrade also depends on the existing asset’s condition, verified geometry, operating restrictions and the approvals required for structural changes.']
    ],
    links: [['https://www.api.org/products-and-services/standards/committees', 'API offshore structures and fabrication standards committees']]
  }],
  ['/upstream-operations', {
    title: 'Campaign readiness and field support',
    intro: 'The operating program sets the sequence. Readiness work checks whether the rig, well equipment, third-party services and field logistics can support that sequence at the required times.',
    topics: [
      ['Equipment compatibility', 'Build a register of wellhead, rig-floor and service equipment interfaces. Review pressure and temperature ratings, connection compatibility, handling constraints and supplier documentation against the approved operating basis.'],
      ['Mobilization readiness', 'Identify equipment that must be inspected, tested or delivered before mobilization. Include spare parts, lifting and handling equipment, crew and vendor availability, transport lead times and contingencies for critical items.'],
      ['Working with operations data', 'Review production and equipment data in context. A change in rate may reflect operating settings, downtime or measurement conditions. Record the circumstances before drawing conclusions about equipment performance or reservoir behavior.'],
      ['Records and handover', 'Keep equipment status, decisions, approved deviations and outstanding actions traceable by asset or work package. Agree what the operator needs at each handover, from rig-up readiness to end-of-campaign records.']
    ],
    questions: [
      ['Where does the operator’s approved well program fit?', 'It remains the controlling basis for the operation. Engineering support can identify coordination issues and prepare records for review. Decisions that change the approved basis follow the operator’s authorization process.']
    ],
    links: [['https://www.api.org/products-and-services/standards/important-standards-announcements/spec-6a', 'API reference for wellhead and tree equipment']]
  }],
  ['/epc', {
    title: 'Deliverables from engineering to turnover',
    intro: 'An EPC work package needs a clear route from design intent to acceptance. The work is easiest to control when scope boundaries, vendor obligations and commissioning responsibilities are agreed before commitments are made.',
    topics: [
      ['Engineering definition', 'Define the boundaries between facilities and disciplines. Depending on scope, inputs may include the design basis, process or utility requirements, equipment data sheets, layout, tie-in registers and discipline deliverable schedules.'],
      ['Procurement and vendor documentation', 'Turn the design requirements into requisitions and data requirements for suppliers. During bid evaluation, record technical deviations and clarify which drawings, inspection records, test certificates and spare-parts data will be supplied.'],
      ['Construction coordination', 'Plan the work around available access, approved drawings, equipment delivery and inspection release. For live sites, align work packages with tie-in approvals, operating restrictions and shutdown availability. Update the plan when any of those inputs changes.'],
      ['Mechanical completion and commissioning', 'Organize turnover records around system boundaries. Track walkdowns, equipment installation checks and outstanding items against the agreed completion criteria, with clear ownership of each qualification and punch-list item.']
    ],
    questions: [
      ['What makes an EPC tender comparable across bidders?', 'A defined scope boundary, revision-controlled data, an agreed deliverables list, clear client-supplied items and consistent acceptance criteria. Capture bidder exclusions and assumptions so the commercial comparison reflects the same responsibilities.'],
      ['Can a processing facility be scoped in stages?', 'Yes. A staged scope can establish design and procurement inputs before construction is priced in detail. Specify how each stage is accepted and which decisions must be closed before the next stage is released.']
    ]
  }],
  ['/subsea-marine', {
    title: 'Interfaces that govern offshore execution',
    intro: 'Installation readiness depends on the interaction between temporary cargo conditions, vessel capability, the seabed or platform interface and the weather window. Validate these together before the installation sequence is treated as executable.',
    topics: [
      ['Transport and loadout', 'Coordinate the yard, transport contractor and offshore installation party around the same geometry, weight and center-of-gravity information. Track the evidence needed to release the cargo for loadout, sail-away and offshore handling.'],
      ['Vessel and offshore constraints', 'Review lifting capability at the required operating configuration, deck space, equipment interfaces and mobilization constraints. Use project-specific environmental assumptions when planning allowable conditions and contingencies.'],
      ['Subsea tie-ins and survey', 'Confirm equipment orientation, interfaces, survey references, handling requirements and remotely operated vehicle access where relevant. Resolve differences between supplier drawings and installation drawings before closeout of the engineering package.'],
      ['Readiness and handover records', 'Agree what the client, vessel team and any independent assurance parties must review. Installation records can include survey results, inspection evidence, outstanding items and records of approved field changes.']
    ],
    questions: [
      ['When should the vessel contractor be involved?', 'Engage the vessel contractor early enough to test the installation concept against equipment limits, deck layout, transport requirements and mobilization. Changes in vessel assumptions can affect fabrication details and offshore sequencing.']
    ],
    links: [['https://www.dnv.com/energy/standards-guidelines/dnv-st-n001-marine-operations-and-marine-warranty/', 'DNV reference for marine operations and marine warranty']]
  }],
  ['/projects', {
    title: 'How to read the engineering cases',
    intro: 'The three examples cover different points in the project lifecycle. Each gives a set of illustrative parameters and explains the decisions and acceptance records a delivery team would need to address.',
    topics: [
      ['Drilling package integration', 'Use the deepwater example to assess drilling equipment interfaces, drill-floor layout and utilities. Compare proposed equipment weights, operating duties and maintenance clearances with the specific rig configuration.'],
      ['Steel fabrication and loadout', 'Use the modular fabrication example to assess weld and material traceability, interface tolerances and the transfer from the yard to the transport team. Confirm yard constraints and the intended loadout method before finalizing an estimate.'],
      ['Marine installation', 'Use the platform installation example to assess vessel and lifting compatibility, the release points from loadout to placement, and the records that document final installation. Confirm coverage of survey, marine assurance and offshore contingencies in the proposed scope.'],
      ['Specification and availability checks', 'The example figures describe hypothetical operating or construction parameters. Actual fleet availability, equipment suitability and project experience should be checked against a current, asset-specific proposal.']
    ]
  }],
  ['/projects/deepwater-drilling', {
    title: 'Case walkthrough',
    intro: 'In this illustrative scope, the owner needs a drill-floor equipment package and the interfaces required to integrate it with a deepwater rig. The water-depth and drilling-depth figures describe the scenario. Equipment selection would require a separate, asset-specific review.',
    topics: [
      ['Resolve drill-floor layout early', 'Map pipe-handling routes, deck loading and access for inspection and maintenance. Review vendor drawings together so changes in equipment location are reflected in supports, utilities and clearances.'],
      ['Confirm the utility demand', 'Combine vendor data for power, hydraulic supply, controls and other utilities. Record which party supplies each service and whether the expected duty can be supported by the existing rig infrastructure.'],
      ['Define the testing boundary', 'Separate vendor acceptance tests from integrated checks on the rig. Assign responsibility for controls interfaces, connections and outstanding punch items before the commissioning sequence is agreed.'],
      ['Turnover evidence', 'A typical package would bring together equipment data, approved layout revisions, test records and a list of actions that must be closed before operation. The case illustrates that documentation requirement without claiming a completed deployment.']
    ]
  }],
  ['/projects/modular-fabrication', {
    title: 'Case walkthrough',
    intro: 'In this example, 1,800 tonnes of steelwork must reach loadout as a module that can connect with adjoining structures and systems. The weight provides context for the delivery scope. The engineering challenge is controlling the interfaces from the first assemblies to final survey.',
    topics: [
      ['Release material and assemblies', 'Trace steel identification to the approved material records and maintain that traceability as material moves through fabrication. Sequence major assemblies around yard capacity, access for inspection and the planned joining sequence.'],
      ['Control critical dimensions', 'Agree the survey datums and the tolerances that matter to the adjoining modules. Verify bearing surfaces and connection points at planned stages so fit-up deviations can be resolved while there is still access to the work.'],
      ['Prepare for the next contractor', 'Coordinate final weight and center-of-gravity information, temporary supports and transport assumptions with the marine team. Confirm which evidence the receiving party requires before loading the module.'],
      ['Acceptance records', 'A representative handover would include material and weld records, dimensional reports, coating inspection evidence where specified, and approved dispositions for outstanding deviations.']
    ]
  }],
  ['/projects/platform-installation', {
    title: 'Case walkthrough',
    intro: 'This example considers a 3,200-tonne jacket in 125 metres of water. Those two figures set the scale. Cargo geometry, temporary conditions, vessel capability and the offshore site are the remaining starting inputs for evaluating an installation concept.',
    topics: [
      ['Allocate responsibilities across the voyage', 'Define who releases the cargo, approves transport assumptions, controls changes and signs off the installation stages. Distribute the agreed interface and reference data to the yard, vessel operator, survey team and installation contractor.'],
      ['Connect the vessel decision to the engineering', 'Evaluate the proposed equipment and vessel arrangement against the handling stages, available deck space and project weather assumptions. A different vessel can change temporary handling or transport requirements, even if the installed jacket is unchanged.'],
      ['Plan the offshore acceptance point', 'Agree the survey references and final placement records before mobilization. Document deviations through the project’s review process and confirm the information that the next offshore campaign will need.'],
      ['Evidence for handover', 'A representative closeout package may contain transport release records, lift and installation sign-offs, final survey data and an agreed register of outstanding work.']
    ]
  }],
  ['/hse', {
    title: 'Controls across the work lifecycle',
    intro: 'HSE planning identifies the hazards, names the controls that must hold and sets out how people verify those controls at the worksite. That process starts before mobilization and continues through execution and closeout.',
    topics: [
      ['Before mobilization', 'Identify the responsible operator and contractors, align permit and isolation responsibilities, and review emergency response, competence and site induction requirements. For concurrent activities, determine which team coordinates changes that may affect another workfront.'],
      ['Before and during the task', 'Check that the work authorization, personnel, equipment and conditions match the approved task. Pause when conditions change or a critical control cannot be verified. Reassess the work with the responsible team before restarting.'],
      ['Occupational exposure', 'Review exposures such as welding fumes, noise and ergonomic load during task planning. Select measures for the particular work environment and check that the people carrying out the task understand the limitations of the controls.'],
      ['Assurance and follow-up', 'Use evidence such as barrier checks, inspections, drill findings and corrective-action closure to understand how controls are functioning. Review incident and near-miss information alongside those checks to identify where work planning needs to change.']
    ],
    questions: [
      ['How should a client verify project HSE requirements?', 'Request the management-system documents, project HSE plan, reporting definitions and any applicable certificates or approvals during qualification. Check the scope and validity of any certificate against the legal entity and work package.']
    ],
    links: [['https://www.iogp.org/workstreams/safety/safety/life-savingrules/', 'IOGP Life-Saving Rules and guidance']]
  }],
  ['/sustainability', {
    title: 'What a project can measure',
    intro: 'Environmental performance depends on the boundary used, the quality of the data and the conditions under which the work was performed. Agree the measures and the source records before setting a baseline or comparing delivery options.',
    topics: [
      ['Fuel and campaign activity', 'Track fuel use with vessel operating hours, standby time and campaign duration. Where the data supports comparison, explain differences in weather, vessel duty and work scope so one campaign is not treated as directly comparable to another without context.'],
      ['Energy and emissions accounting', 'Document whether the assessment covers the yard, transport, offshore operations or multiple stages. Record the fuel and electricity data used, the source of any emissions factors and how any gaps were estimated.'],
      ['Water, discharges and waste', 'Identify the waste streams, water use and applicable discharge conditions for the work package. Keep records of quantities, handling arrangements, approved disposal or recovery routes and responsibility for those records.'],
      ['Practical decision points', 'Assess options when they can still influence the project. Examples include fabrication cutting plans, vessel scheduling, temporary power arrangements and equipment maintenance access. Record the trade-offs alongside safety, integrity and schedule constraints.']
    ],
    questions: [
      ['Does this page report company emissions or reduction targets?', 'This page describes the measurements and records that may form part of a project scope. Ask the commercial team about verified disclosures or commitments relevant to a specific tender.']
    ],
    links: [['https://www.ifc.org/en/insights-reports/2015/publications-policy-ehs-offshore', 'IFC environmental guidance for offshore oil and gas projects']]
  }],
  ['/news', {
    title: 'What the newsroom covers',
    intro: 'The newsroom brings together market publications, offshore technology updates and energy infrastructure events. Each editorial entry identifies its publisher and carries a link readers can use to examine the original material.',
    topics: [
      ['Market reports', 'Supply, demand, storage and refining analysis can inform the context for an offshore program. When comparing two editions, note the date, forecast period and any change in assumptions. Market reporting should sit alongside the project’s own investment and scheduling analysis.'],
      ['Technology announcements', 'Deployment announcements can identify an engineering approach worth assessing. Check whether the publisher describes a field trial, first installation or broader operating history, and look for the conditions under which the equipment was applied.'],
      ['Industry events', 'The event page links to organizers for dates, access requirements and agendas. Organizer pages are also the place to check for late schedule changes and materials released after a session.'],
      ['Automatically refreshed headlines', 'The EIA section displays the publisher’s article titles and dates. The feed’s refresh date records when the site last fetched the headlines. The publisher link remains available if the feed is temporarily unavailable.']
    ],
    links: [['/news/events', 'Browse industry events'], ['https://www.eia.gov/todayinenergy/', 'EIA Today in Energy']]
  }],
  ['/news/events', {
    title: 'Use the listings to plan participation',
    intro: 'These listings include both report releases and scheduled sessions. Follow the organizer’s link to confirm the format, local time, registration process and any eligibility or access conditions.',
    topics: [
      ['Report releases', 'A release date identifies when the publisher plans to make the publication available. Publisher pages may provide extracts or summaries alongside material that requires registration or a subscription.'],
      ['Workshops and briefings', 'Check the agenda to see which sessions concern your work. For power infrastructure events, useful topics may include responsibility for network investment, project financing and how operators and regulators measure demand.'],
      ['After the event', 'The original listing may link to the agenda, recordings, presentations or the report associated with the session. Availability varies by organizer, and some discussions may remain private.']
    ],
    links: [['https://www.iea.org/events', 'International Energy Agency event calendar']]
  }],
  ['/news/financing-power-systems-in-africa', {
    title: 'Questions the workshop puts on the agenda',
    intro: 'The organizer listed transmission financing, network planning, access to electricity and energy statistics on the agenda for the 15–16 December 2026 workshop in Paris.',
    topics: [
      ['Transmission investment', 'The IEA linked the opening session to its work on financing transmission in Africa. Infrastructure teams may use this topic to compare how prospective projects establish the need for capacity, the timing of investment and the allocation of delivery responsibilities.'],
      ['Planning and evidence', 'The agenda also covered grid planning, digitalization, electricity access and statistics. These are linked decisions for project teams because demand assumptions affect network sizing, which in turn affects when capital is required.'],
      ['Access and follow-up', 'The organizer describes the session as a workshop and publishes the venue and agenda on its listing. Use that source for any participation requirements or post-event downloads.']
    ],
    links: [['https://www.iea.org/events/iea-workshop-financing-power-systems-in-africa', 'Official IEA workshop agenda and downloads']]
  }],
  ['/news/iea-december-2026-oil-market-report', {
    title: 'Reading the report alongside project assumptions',
    intro: 'The December release is part of the IEA’s monthly Oil Market Report series. The publisher describes coverage of production, consumption, stocks, refining and prices, with historical data and forecasts.',
    topics: [
      ['Separate observed data from forecasts', 'When using the report in a project review, record the publication month and whether the figure is a reported observation or a forecast. Revisions between editions may affect the comparison even when the underlying project assumptions have not changed.'],
      ['Compare the relevant market segment', 'An upstream project, a refinery package and a marine installation campaign have different exposures. Identify which metric is relevant to the commercial decision and assess any local constraints separately.'],
      ['Source access', 'The event page links to the report. The IEA explains the terms of access for its Oil Market Report series and the highlights it makes available.']
    ],
    links: [['https://www.iea.org/events/oil-market-report-december-2026', 'Official December report launch and access']]
  }],
  ['/news/buzios-electric-reservoir-control', {
    title: 'What the completion changes',
    intro: 'SLB reported that the Búzios installation uses one electric control line to serve three interval control valves and four permanent downhole gauges. The scope gives the operator a way to monitor and adjust individual zones.',
    topics: [
      ['System integration', 'Changing the downhole control architecture shifts engineering attention toward electrical interfaces, controls integration and qualification under the particular well conditions. The announcement gives an example for engineering review, with the published details tied to this installation.'],
      ['What a comparable application needs to establish', 'Review the well and reservoir requirements, compatibility with the existing controls architecture, installation constraints and the operator’s qualification and acceptance process. Evidence from one application can guide the questions without establishing suitability for another field.'],
      ['Publisher context', 'SLB attributes the deployment to a development program involving Petrobras and other partners. The publisher release provides the reported configuration and deployment details.']
    ],
    links: [['https://www.slb.com/newsroom/press-release/2026/pr-2026-1209-slb-petrobras', 'Original SLB release on Búzios']]
  }],
  ['/contact', {
    title: 'Prepare your inquiry',
    intro: 'A short, clearly scoped brief makes commercial review more useful. Provide the project or asset type, a general location, the current project stage, the requested scope and any fixed submission or mobilization dates.',
    topics: [
      ['Joint ventures and partnerships', 'Describe the opportunity, the capabilities you are looking for, the roles already assigned and the immediate commercial decision. Use a high-level brief until the parties have agreed how to exchange confidential information.'],
      ['Rig chartering', 'Include the type of rig or drilling package, the operating region, expected duration and approximate mobilization window. Identify known operating limits or equipment requirements that may affect suitability.'],
      ['EPC tenders', 'Include the facility or package name if you can share it, the procurement stage, scope boundary and tender deadline. Mention any mandatory qualification, inspection or commissioning requirements that should be considered early.'],
      ['Privacy requests', 'Choose Privacy request and briefly describe the information or correspondence involved. Include the inquiry reference if you have one. Keep identity documents and sensitive details out of the initial message.']
    ],
    questions: [
      ['Should technical drawings go into the initial brief?', 'Summarize the scope and list the documents available. Agree an appropriate exchange channel before sending controlled drawings, credentials, client data or contract documents.'],
      ['What does an inquiry reference mean?', 'A reference identifies a submission the site accepted. Acknowledgment alone does not confirm asset availability, tender acceptance or commercial terms.']
    ],
    links: [['/privacy-policy', 'How inquiry information is handled']]
  }],
  ['/privacy-policy', {
    title: 'Managing information you have shared',
    intro: 'When making an inquiry, include the contact and project information needed to understand your request. Initial correspondence is easier to handle when it contains a brief account of the matter and uses a work email you can access.',
    topics: [
      ['Correct a submitted detail', 'Describe the information that needs to change and identify the relevant inquiry using its reference, if available. Include enough context to locate the earlier message.'],
      ['Request information about your data', 'Explain which inquiry or correspondence the request relates to and specify the action you are asking for. Additional information may be needed to confirm your identity or clarify the scope before the request can be addressed.'],
      ['Understand linked publisher services', 'The news section links to third-party publishers. The newsroom retrieves EIA headlines from the server. Visiting a publisher’s website is a separate interaction governed by its own privacy information and settings.']
    ],
    links: [['/cookie-policy', 'Browser storage and preference controls'], ['/contact', 'Privacy inquiry channel']]
  }],
  ['/terms-of-use', {
    title: 'Using material from the website',
    intro: 'The public pages provide a general overview of the company’s services and examples of engineering scopes. The following situations should be handled through the relevant project documentation or directly with the parties involved.',
    topics: [
      ['Technical and commercial decisions', 'Use the project-specific design basis, current drawings, agreed specifications and applicable approvals when assessing suitability. The website’s examples are informational, and illustrative dimensions or capacity figures are not a statement of asset availability.'],
      ['Referencing and reproducing content', 'When referencing a news entry, check the original publisher for the full announcement and its reuse conditions. Contact Rossi Energy about proposed reproduction of its branding, page content or visual material.'],
      ['Correspondence and document exchange', 'An inquiry can identify the parties and scope for further discussion. Transfer documents subject to confidentiality or access restrictions only through an agreed method and in line with the applicable project terms.']
    ],
    links: [['/contact', 'Website and commercial inquiries']]
  }],
  ['/cookie-policy', {
    title: 'What is stored and how to reset it',
    intro: 'The cookie notice records your acknowledgment using local storage for this site. Local storage belongs to the browser profile and device you are using.',
    topics: [
      ['The saved preference', 'The setting stores the time you dismissed the notice under a versioned key. Returning to the site within 180 days normally keeps the notice closed. The site uses no analytics or advertising cookies.'],
      ['Reopen the notice', 'Select Cookie settings in the footer or on this page. Selecting Keep essential only closes the notice and updates the time saved in the browser.'],
      ['Clear the preference', 'Use your browser’s site-data controls to clear Rossi Energy’s local storage. The notice may reappear if you use a different browser profile, open a private session or block local storage.']
    ],
    links: [['/privacy-policy', 'Read the privacy policy']]
  }]
]);
