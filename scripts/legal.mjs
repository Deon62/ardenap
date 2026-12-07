// Legal documents for corp.ardena.co.ke. Each document: file, path, titles, summary, intro and sections ([heading, html]).
// Drafted against Kenyan law for review by the company's advocate before reliance in any dispute.
// The consumer products (Ardena, als, Tickopedia) keep their own terms and privacy policies on their own sites.

export const LEGAL_NAME = 'Ardena Platforms Africa Ltd'
// Fill these in from the certificate of incorporation and the ODPC registration certificate.
// Each sentence that uses them only appears once a value is set.
export const COMPANY_NO = ''
export const ODPC_REG = ''
export const EFFECTIVE = '7 December 2026'

export const EMAIL = 'info@ardena.co.ke'
export const DPO = 'dpo@ardena.co.ke'
export const PHONE = '+254 707 856 829'
const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`
const dpo = `<a href="mailto:${DPO}">${DPO}</a>`
const odpc = '<a href="https://www.odpc.go.ke" target="_blank" rel="noopener">odpc.go.ke</a>'
export const WHO = `${LEGAL_NAME}, a private limited company incorporated in the Republic of Kenya under the Companies Act, 2015${COMPANY_NO ? ` (company number ${COMPANY_NO})` : ''}, with its principal place of business in Nakuru, Kenya`

export const legalDocs = [
  /* ------------------------------------------------------------------ */
  {
    file: 'privacy.html', path: '/privacy', short: 'Privacy Notice',
    title: 'Privacy Notice',
    metaTitle: 'Privacy Notice | Ardena Platforms Africa Ltd',
    description: 'How Ardena Platforms Africa Ltd collects, uses, shares and protects personal data on corp.ardena.co.ke and in its business relationships, under the Data Protection Act, 2019 of Kenya.',
    summary: 'How we handle personal data on this website, in enquiries, partnerships, investor relations, client work and recruitment, and the rights you have under the Data Protection Act, 2019.',
    intro: `This Privacy Notice explains how ${WHO} (&ldquo;Ardena&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal data in connection with this website (corp.ardena.co.ke) and our business relationships. We give it to you under section 29 of the Data Protection Act, No. 24 of 2019 (the &ldquo;Act&rdquo;) and the Data Protection (General) Regulations, 2021. Our consumer products have their own privacy policies: the Ardena app at <a href="https://ardena.co.ke/privacy" target="_blank" rel="noopener">ardena.co.ke/privacy</a>, and als and Tickopedia on their own sites. Those policies, not this one, govern your use of those products.`,
    sections: [
      ['Who is responsible for your data', `<p>${LEGAL_NAME} is the data controller for the personal data described in this notice. Where we process personal data on behalf of a client as part of a project, we act as that client&rsquo;s data processor and our <a href="/data-processing">Data Processing Terms</a> apply instead; in that case the client&rsquo;s own privacy notice tells you how your data is used.</p>
        ${ODPC_REG ? `<p>We are registered with the Office of the Data Protection Commissioner (ODPC) as a data controller, registration number ${ODPC_REG}.</p>` : ''}
        <p>Our Data Protection Officer can be reached at ${dpo}. General enquiries go to ${mail}.</p>`],
      ['Whose data this notice covers', `<ul>
        <li><strong>Website visitors</strong> to corp.ardena.co.ke.</li>
        <li><strong>People who contact us</strong> through the contact form, by email, phone or social media.</li>
        <li><strong>Prospective partners</strong> who send a partnership interest.</li>
        <li><strong>Prospective investors</strong> who register an expression of interest in Ardena Early Partners, and their representatives.</li>
        <li><strong>Clients and their staff</strong>, where we deal with them to agree and deliver a service.</li>
        <li><strong>Job and placement applicants</strong> who send us a CV or portfolio.</li>
        <li><strong>Suppliers and contractors</strong> and their contact people.</li></ul>`],
      ['What we collect', `<ul>
        <li><strong>Identity and contact details</strong>: name, email address, phone number, organisation, job title and country of residence.</li>
        <li><strong>Enquiry content</strong>: the topic you choose and anything you write in a message, a brief or an attachment.</li>
        <li><strong>Partnership details</strong>: the category you represent, the areas you are interested in and what you tell us about your organisation.</li>
        <li><strong>Investor enquiry details</strong>: investor category, preferred discussion range, the kind of opportunity you are interested in, your message, and your acknowledgement and consent. If discussions move towards an actual investment, we may later collect identification, source-of-funds and other due-diligence information; we will tell you separately what we need and why at that point.</li>
        <li><strong>Client and contract information</strong>: signatories, billing contacts, invoices, payments and correspondence about the engagement.</li>
        <li><strong>Applicant information</strong>: CV, portfolio, work samples, references and notes from interviews.</li>
        <li><strong>Technical data</strong>: IP address, browser, device type, pages requested and the time of the request, recorded automatically by our hosting provider in server logs for security and reliability.</li></ul>
        <p>We do not ask for, and you should not send us through this website, sensitive personal data as defined in section 2 of the Act (for example health data, biometric data, or data about ethnic origin, religion or sex life), national identity numbers, or payment card details.</p>`],
      ['Why we use it, and our lawful basis', `<p>Section 30 of the Act lets us process personal data only where a lawful basis applies. For each purpose:</p>
        <div class="table"><table><thead><tr><th>Purpose</th><th>Lawful basis under section 30</th></tr></thead><tbody>
          <tr><td>Reply to your enquiry and take the steps you ask for before a contract, such as a proposal or quote</td><td>Steps at your request before entering into a contract (s.30(1)(b)(i)); our legitimate interest in answering enquiries (s.30(1)(b)(vi))</td></tr>
          <tr><td>Assess and progress a partnership interest</td><td>Steps before a contract (s.30(1)(b)(i)); legitimate interest in building commercial partnerships (s.30(1)(b)(vi))</td></tr>
          <tr><td>Record, review and respond to an investor expression of interest, and keep you informed about Ardena Early Partners</td><td>Your consent, given on the form (s.30(1)(a)); legitimate interest in managing investor relations (s.30(1)(b)(vi))</td></tr>
          <tr><td>Carry out identity, anti-money-laundering and other due diligence if an investment is considered</td><td>Compliance with a legal obligation (s.30(1)(b)(ii)), including under the Proceeds of Crime and Anti-Money Laundering Act, 2009, and steps before a contract (s.30(1)(b)(i))</td></tr>
          <tr><td>Deliver services to clients, invoice and get paid</td><td>Performance of a contract (s.30(1)(b)(i))</td></tr>
          <tr><td>Keep accounting and tax records</td><td>Legal obligation (s.30(1)(b)(ii)), including the Tax Procedures Act, 2015</td></tr>
          <tr><td>Consider job and placement applications</td><td>Steps before a contract (s.30(1)(b)(i)); your consent to keep your CV on file for future roles (s.30(1)(a))</td></tr>
          <tr><td>Keep the website secure, prevent spam and abuse, and fix faults</td><td>Legitimate interest in protecting our systems (s.30(1)(b)(vi))</td></tr>
          <tr><td>Establish, exercise or defend legal claims and respond to lawful requests</td><td>Legal obligation and legitimate interest (s.30(1)(b)(ii) and (vi))</td></tr>
          <tr><td>Send news about our products and services</td><td>Your consent (s.30(1)(a) and s.37); we do not send marketing without it</td></tr>
        </tbody></table></div>
        <p>Where we rely on legitimate interest, we have weighed it against your rights and interests. You can object at any time (see section 9).</p>`],
      ['Who we share it with', `<p>We do not sell personal data. We share it only as follows:</p><ul>
        <li><strong>Formspree, Inc.</strong> (United States), which receives website form submissions and delivers them to us, as our processor.</li>
        <li><strong>Vercel Inc.</strong> (United States, with a global network), which hosts this website and keeps server logs, as our processor.</li>
        <li><strong>Google LLC</strong>, which serves the web fonts used on this site. When a page loads, your browser requests the fonts from Google&rsquo;s servers, which receive your IP address and browser details.</li>
        <li><strong>Our email, document storage and productivity providers</strong>, which store correspondence and files for us as processors under their data processing terms.</li>
        <li><strong>Professional advisers</strong> such as our advocates, auditors and accountants, who are bound by confidentiality.</li>
        <li><strong>Banks, payment providers and the Kenya Revenue Authority</strong>, where needed to invoice, receive payment and meet tax obligations.</li>
        <li><strong>Authorities</strong>, such as courts, the ODPC, the Capital Markets Authority or the police, where the law requires it. We disclose only what the specific request requires (see our <a href="/legal#requests">approach to legal requests</a>).</li>
        <li><strong>A successor</strong>, if all or part of our business is reorganised, merged or sold, subject to the same protections.</li></ul>
        <p>Each processor acts only on our instructions under a written contract, as section 42 of the Act requires.</p>`],
      ['Transfers outside Kenya', `<p>Some of the providers above store or process data outside Kenya, mainly in the United States and the European Union. We transfer personal data outside Kenya only where section 48 of the Act and the Data Protection (General) Regulations, 2021 allow it: where we have given the ODPC proof of appropriate safeguards (such as contractual clauses binding the recipient to protection comparable to the Act), where the transfer is necessary for a contract with you or for steps you asked for before one, or with your consent. You can ask ${dpo} which safeguard applies to a particular transfer.</p>`],
      ['How long we keep it', `<div class="table"><table><thead><tr><th>Record</th><th>Retention</th></tr></thead><tbody>
          <tr><td>General and partnership enquiries that do not lead to a contract</td><td>2 years after our last contact, then deleted</td></tr>
          <tr><td>Investor expressions of interest</td><td>3 years after our last contact, or until you withdraw consent, whichever is sooner, unless a legal obligation or claim requires longer</td></tr>
          <tr><td>Investor due-diligence and know-your-customer records</td><td>For the period required by the anti-money-laundering and companies laws that apply, and at least as long as the resulting shareholding plus 7 years</td></tr>
          <tr><td>Client contracts, invoices and accounting records</td><td>7 years after the end of the financial year they relate to, which covers the five-year minimum in section 23 of the Tax Procedures Act, 2015</td></tr>
          <tr><td>Job and placement applications</td><td>6 months after the role is filled, or 12 months if you agree that we keep your CV for future roles</td></tr>
          <tr><td>Website server logs</td><td>For the short period our hosting provider keeps them for security and diagnostics</td></tr>
        </tbody></table></div>
        <p>Section 39 of the Act requires us to keep personal data no longer than necessary. At the end of a retention period we delete the data or anonymise it so that it no longer identifies you.</p>`],
      ['How we protect it', `<p>Under section 41 of the Act we use technical and organisational measures appropriate to the risk, including encryption in transit (TLS) for this website and its forms, access limited to staff who need it, multi-factor authentication on the accounts that hold personal data, and processors bound by data processing contracts.</p>
        <p>If a personal data breach creates a real risk of harm to you, we will notify the ODPC within 72 hours of becoming aware of it and tell you without undue delay, as section 43 of the Act requires, with the steps you can take to protect yourself.</p>`],
      ['Your rights', `<p>Under section 26 and related provisions of the Act you have the right to:</p><ul>
        <li>be informed of how your personal data is used (this notice);</li>
        <li>access the personal data we hold about you;</li>
        <li>object to all or part of the processing, including processing based on legitimate interest and all direct marketing (s.36);</li>
        <li>have false or misleading data corrected, and have data we no longer have a lawful basis to keep deleted (s.40);</li>
        <li>receive data you gave us in a structured, commonly used and machine-readable format, and have it sent to another controller where technically possible (s.38);</li>
        <li>withdraw consent at any time, without affecting processing that took place before you withdrew it (s.32);</li>
        <li>not be subject to a decision based solely on automated processing that significantly affects you (s.35). We make no such decisions through this website.</li></ul>
        <p>To use any of these rights, email ${dpo}. We may need to confirm your identity first. We respond within the time limits in the Data Protection (General) Regulations, 2021, and we do not charge for a request unless it is manifestly unfounded or excessive.</p>
        <p>If you are unhappy with how we have handled your data, please tell us first so we can try to put it right. You also have the right to complain to the Office of the Data Protection Commissioner at ${odpc}.</p>`],
      ['Cookies and similar technologies', `<p>This website does not set cookies of its own and does not use advertising or cross-site tracking technologies. It loads fonts from Google, as described in section 5, and your browser may keep its own cache of pages and files. If we add analytics or other non-essential cookies in future, we will update this notice first and, where the law requires, ask for your consent before setting them.</p>`],
      ['Children', `<p>This website and our services are for businesses and adults. We do not knowingly collect personal data from anyone under 18. Section 33 of the Act requires parental or guardian consent to process a child&rsquo;s data; if you believe a child has sent us personal data, contact ${dpo} and we will delete it.</p>`],
      ['Changes to this notice', `<p>We review this notice regularly. When we change it, we update the effective date at the top. If a change materially affects how we use personal data you have already given us, we will tell you directly where we have your contact details.</p>`],
      ['Contact', `<p>Data Protection Officer: ${dpo}<br />General: ${mail}<br />Phone: ${PHONE}<br />Post: ${LEGAL_NAME}, Nakuru, Kenya</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'terms.html', path: '/terms', short: 'Website Terms',
    title: 'Website Terms of Use',
    metaTitle: 'Website Terms of Use | Ardena Platforms Africa Ltd',
    description: 'The terms that apply when you use corp.ardena.co.ke, the company website of Ardena Platforms Africa Ltd.',
    summary: 'The rules for using this website: what you may and may not do, who owns the content, and the limits of what the website promises.',
    intro: `These Website Terms of Use apply to your use of corp.ardena.co.ke (the &ldquo;Website&rdquo;), operated by ${WHO} (&ldquo;Ardena&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the Website you accept these terms. If you do not accept them, please do not use the Website.`,
    sections: [
      ['What this Website is', `<p>The Website is the company site of ${LEGAL_NAME}. It describes our company, our products and the services we offer, and lets you contact us, register partnership interest and register investor interest.</p>
        <p>It is not the place where our products are used or bought. The Ardena car rental marketplace, als and Tickopedia have their own websites, apps and terms, which govern your use of them: see <a href="https://ardena.co.ke/terms" target="_blank" rel="noopener">ardena.co.ke/terms</a> and the terms on each product&rsquo;s site.</p>`],
      ['Information on the Website', `<p>We take care to keep the Website accurate and up to date, but its content is general information about Ardena. It is not professional, legal, financial or investment advice, and it is not an offer capable of acceptance. Descriptions of services are not a contract; any engagement is governed by a signed statement of work and our <a href="/terms-of-business">Terms of Business</a>.</p>
        <p>Nothing on the Website, including the <a href="/investors">Investor Relations</a> page, is an offer or invitation to buy or subscribe for shares or other securities. Our <a href="/investor-notice">Investor Relations Notice</a> applies to that content.</p>`],
      ['Using the Website properly', `<p>You may view, download and print pages for your own information. You must not:</p><ul>
        <li>use the Website in a way that breaks any law, including the Computer Misuse and Cybercrimes Act, 2018;</li>
        <li>try to gain unauthorised access to the Website, its servers or any connected system, or interfere with its operation, for example through malicious code, denial-of-service attacks or vulnerability scanning without our written permission;</li>
        <li>scrape, harvest or bulk-collect content or contact details from the Website;</li>
        <li>submit forms with false information, in someone else&rsquo;s name, or to send spam;</li>
        <li>use the Website to impersonate Ardena or any of our staff, or suggest an endorsement we have not given.</li></ul>
        <p>If you find a security weakness, please report it to ${mail} rather than testing it further. We will not take action against good-faith reports made this way.</p>`],
      ['Intellectual property', `<p>The Website, its text, design, graphics, logos and code, and the names Ardena Platforms, Ardena, als and Tickopedia, belong to ${LEGAL_NAME} or its licensors and are protected by the Copyright Act, 2001, the Trade Marks Act (Cap. 506) and other laws. Except for the personal use allowed above, you may not copy, reproduce, adapt, publish or use them commercially without our prior written consent.</p>
        <p>Journalists and analysts may refer to our names and quote short extracts in accurate, factual reporting without asking us first, as long as they do not suggest an endorsement. Names and logos of third parties, such as Google Play and the App Store, belong to their owners.</p>`],
      ['What you send us', `<p>When you send us information through a form or by email, you confirm that it is accurate and that you are entitled to share it. We use it as described in our <a href="/privacy">Privacy Notice</a>. Unless we agree otherwise in writing, ideas or proposals you send us unprompted are not confidential, and sending them does not create any obligation on us.</p>`],
      ['Links to other websites', `<p>The Website links to our product sites, app stores, social networks and other third-party websites. We are not responsible for websites we do not control, and a link is not an endorsement of their content.</p>`],
      ['Availability', `<p>We provide the Website free of charge, &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We may change, suspend or withdraw any part of it without notice and do not promise that it will be uninterrupted, error-free or free of viruses. You should use your own virus protection.</p>`],
      ['Our liability', `<p>To the fullest extent permitted by Kenyan law, we are not liable for any loss or damage arising from your use of, or inability to use, the Website or from relying on its content, including loss of profit, business, data or opportunity, or any indirect or consequential loss.</p>
        <p>Nothing in these terms limits liability that cannot be limited by law, including liability for fraud or for death or personal injury caused by negligence, or any right you have as a consumer under the Consumer Protection Act, 2012.</p>`],
      ['Changes to these terms', `<p>We may update these terms by posting a new version on the Website with a new effective date. The version in force when you use the Website applies to that use.</p>`],
      ['Governing law and disputes', `<p>These terms are governed by the laws of the Republic of Kenya. Before starting proceedings, you and we will try to resolve any dispute through good-faith discussion. Disputes that are not resolved are subject to the exclusive jurisdiction of the courts of Kenya, although either side may seek urgent injunctive relief from a Kenyan court at any time.</p>`],
      ['Contact', `<p>${LEGAL_NAME}, Nakuru, Kenya. Email ${mail}, phone ${PHONE}.</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'terms-of-business.html', path: '/terms-of-business', short: 'Terms of Business',
    title: 'Terms of Business',
    metaTitle: 'Terms of Business for Client Services | Ardena Platforms Africa Ltd',
    description: 'The standard terms on which Ardena Platforms Africa Ltd provides software development, AI, automation, consultancy, commerce, payments, hosting, support, design, training and developer outsourcing services.',
    summary: 'The standard terms that apply to every project, dedicated team, support plan, training and advisory engagement we take on for clients.',
    intro: `These Terms of Business apply to all services provided by ${WHO} (&ldquo;Ardena&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) to a client (&ldquo;you&rdquo;). They form a contract together with the proposal, statement of work or order form you accept (each a &ldquo;Statement of Work&rdquo;). If a Statement of Work conflicts with these terms, the Statement of Work prevails for that engagement only. Any terms you send with a purchase order do not apply unless we agree to them in writing.`,
    sections: [
      ['Definitions', `<ul>
        <li><strong>Agreement</strong> means these Terms of Business, each Statement of Work and the documents they refer to, including our <a href="/data-processing">Data Processing Terms</a> where they apply.</li>
        <li><strong>Deliverables</strong> means the software, designs, documents, reports, training materials and other materials we create for you under a Statement of Work.</li>
        <li><strong>Background Materials</strong> means anything we owned or developed before or independently of the engagement, including our tools, libraries, templates, know-how and our own products such as Ardena, als and Tickopedia.</li>
        <li><strong>Third-Party Materials</strong> means open-source software, hosted services, APIs, fonts, images and other materials owned by others.</li>
        <li><strong>Client Materials</strong> means content, data, branding, credentials and information you provide to us.</li>
        <li><strong>Business Day</strong> means a day other than a Saturday, Sunday or public holiday in Kenya.</li></ul>`],
      ['How an engagement starts', `<p>We start work once you have accepted a Statement of Work in writing (including by email or electronic signature, which the Kenya Information and Communications Act recognises) and, where the Statement of Work requires it, paid the deposit. Quotes are valid for 30 days unless they state otherwise.</p>
        <p>Each Statement of Work describes the scope, deliverables, milestones, timeline, fees and assumptions. Anything not described in it is outside the scope.</p>`],
      ['Types of engagement', `<ul>
        <li><strong>Projects</strong>: an agreed scope delivered for an agreed price, invoiced by milestone.</li>
        <li><strong>Dedicated teams and developer outsourcing</strong>: people or hours provided each month at agreed rates, invoiced monthly in advance unless agreed otherwise. See section 13.</li>
        <li><strong>Hosting, maintenance and support plans</strong>: services provided each month at the scope and response times in the Statement of Work.</li>
        <li><strong>Consultancy and advisory</strong>: assessments, reviews and recommendations given on the information available to us at the time. Decisions to act on them remain yours.</li>
        <li><strong>Training</strong>: workshops delivered on the dates agreed. Training materials remain ours and are licensed to you for internal use by the participants.</li></ul>`],
      ['Changes to scope', `<p>Either party may request a change. We will tell you in writing how it affects price, timeline and other work, and the change takes effect only once both parties agree to it in writing. Until then we continue with the agreed scope.</p>
        <p>Delays caused by late approvals, late Client Materials or changes in direction may move the timeline and, for fixed-price work, may be charged as a change.</p>`],
      ['Your responsibilities', `<p>You agree to:</p><ul>
        <li>provide accurate information, Client Materials, access and decisions on time, and name a contact with authority to approve work;</li>
        <li>make sure you have the rights to the Client Materials and that our use of them as you instruct will not infringe anyone&rsquo;s rights or break any law;</li>
        <li>review and respond to deliverables within the acceptance period;</li>
        <li>keep your own backups, and hold in your own name the accounts your product depends on, such as hosting, domains, app store developer accounts, M-Pesa and payment gateway accounts;</li>
        <li>obtain the licences, approvals and registrations your business needs, for example from the Central Bank of Kenya under the National Payment System Act, 2011 if you provide payment services, and comply with the laws that apply to your business, including as a data controller under the Data Protection Act, 2019.</li></ul>`],
      ['Fees, invoices and payment', `<ul>
        <li>Fees are set out in the Statement of Work in Kenya shillings (KES) unless it states another currency. Fees exclude VAT and other taxes, which we add where the law requires.</li>
        <li>Unless the Statement of Work says otherwise, projects are invoiced as a deposit of 40% on acceptance, with the balance by milestone and the final milestone on delivery.</li>
        <li>Invoices are payable within 14 days of the invoice date by bank transfer, M-Pesa or another method we accept. Where you are required to withhold tax, you will give us the withholding certificate promptly.</li>
        <li>If an invoice is unpaid 14 days after its due date, we may pause work after giving you 7 days&rsquo; written notice, and charge interest on the overdue amount at 1% per month until paid. Timelines move by the length of any pause.</li>
        <li>Third-party costs we incur on your behalf with your approval, such as hosting, licences, domains or paid APIs, are recharged at cost or paid by you directly.</li>
        <li>If you dispute part of an invoice, tell us within 7 days and pay the undisputed part on time.</li></ul>`],
      ['Delivery and acceptance', `<p>When we deliver a milestone, you have 10 Business Days (or the period in the Statement of Work) to test it against the agreed acceptance criteria and either accept it or give us a written list of the ways it does not meet them. We will fix those defects and redeliver, and the same process applies to the fixed items.</p>
        <p>A deliverable is accepted when you accept it in writing, when the acceptance period ends without a written list of defects, or when you use it in live operation, whichever happens first.</p>`],
      ['Intellectual property and code ownership', `<ul>
        <li><strong>Deliverables.</strong> When you have paid all fees for a deliverable in full, we assign to you the copyright and other intellectual property in it, and this clause is that written assignment for the purposes of section 33 of the Copyright Act, 2001. Until then we grant you a licence to use it for evaluation and testing only.</li>
        <li><strong>Background Materials.</strong> We keep ownership of our Background Materials. Where they are part of a deliverable, we grant you a non-exclusive, perpetual, royalty-free licence to use, modify and run them as part of that deliverable. Our own products are licensed separately under their own terms.</li>
        <li><strong>Third-Party Materials</strong> are used under their own licences, which you agree to follow. We will tell you about any licence that is likely to restrict your use.</li>
        <li><strong>Client Materials</strong> remain yours. You grant us a licence to use them only to perform the services.</li>
        <li><strong>Portfolio.</strong> Unless you ask us not to in writing, we may name you as a client and describe the work in general terms, without disclosing confidential information.</li></ul>`],
      ['Handover', `<p>On completion and full payment we hand over the source code, credentials we created for you and the documentation described in the Statement of Work. Where anything is hosted on our accounts, we will help you move it to yours within a reasonable time, and may charge for migration work beyond what the Statement of Work includes.</p>`],
      ['Confidentiality', `<p>Each party will keep the other&rsquo;s confidential information confidential, use it only for the engagement, and share it only with staff, subcontractors and advisers who need it and are bound by similar duties. This does not apply to information that is public through no fault of the receiving party, already known to it, independently developed, or required to be disclosed by law, a court or a regulator. These duties last for 3 years after the engagement ends, and indefinitely for trade secrets and personal data. We are happy to sign a separate non-disclosure agreement where you need one.</p>`],
      ['Data protection', `<p>Where we process personal data on your behalf, you are the data controller and we are your data processor, and our <a href="/data-processing">Data Processing Terms</a> form part of the Agreement, as section 42 of the Data Protection Act, 2019 requires. Each party will comply with the Data Protection Act, 2019, its regulations and any other data protection law that applies to it.</p>`],
      ['AI services', `<ul>
        <li>We do not use your data, documents or outputs to train or fine-tune AI models for anyone else, and we choose AI providers whose terms do not allow them to do so, unless you agree otherwise in writing.</li>
        <li>AI outputs can be inaccurate. Before launch we test AI features against the evaluation criteria in the Statement of Work, but you remain responsible for how outputs are used in your business, for human review where decisions significantly affect people, and for telling your users when they are dealing with an AI system where the law or fairness requires it.</li>
        <li>Fees charged by AI model providers for your usage are a third-party cost under section 6.</li></ul>`],
      ['Developer outsourcing and dedicated teams', `<ul>
        <li>People we provide remain our employees or contractors. We are responsible for their pay, statutory deductions and contributions, and compliance with the Employment Act, 2007. Nothing in the Agreement creates an employment relationship between you and them.</li>
        <li>You direct the day-to-day work; we remain responsible for their conduct and replace anyone who is unsuitable within a reasonable time.</li>
        <li>During the engagement and for 12 months after it ends, you will not directly or indirectly employ or engage anyone we provided to you without our written consent. If you do, you will pay us a placement fee equal to 25% of their first-year gross remuneration. This does not prevent anyone from responding to a general public advertisement.</li></ul>`],
      ['Warranties', `<p>We will perform the services with reasonable skill and care, using suitably experienced people. For 30 days after acceptance of a project deliverable, we will fix at no extra cost any defect that stops it meeting the agreed acceptance criteria. This does not cover problems caused by changes made by anyone other than us, by Third-Party Materials or services, by your hosting environment or by use outside the agreed specification.</p>
        <p>Apart from what this section and the law say, we give no other warranties. We do not guarantee that software will be error-free or uninterrupted, or that it will produce particular business results.</p>`],
      ['Limitation of liability', `<ul>
        <li>Neither party is liable for loss of profit, revenue, business, goodwill or data, or for indirect or consequential loss.</li>
        <li>Each party&rsquo;s total liability under the Agreement is limited to the fees paid and payable under the relevant Statement of Work in the 12 months before the event giving rise to the claim.</li>
        <li>These limits do not apply to your obligation to pay fees, to liability for fraud, for death or personal injury caused by negligence, for wilful misconduct, for breach of confidentiality, or to any other liability that Kenyan law does not allow to be limited. If you are a consumer, your statutory rights under the Consumer Protection Act, 2012 are not affected.</li></ul>`],
      ['Ending an engagement', `<ul>
        <li>A monthly engagement can be ended by either party with 30 days&rsquo; written notice, unless the Statement of Work sets a minimum term.</li>
        <li>Either party may end the Agreement immediately by written notice if the other materially breaches it and does not remedy the breach within 14 days of being told, or becomes insolvent.</li>
        <li>On termination you pay for work done and costs committed up to the termination date, and we hand over the work paid for.</li>
        <li>Sections on confidentiality, data protection, intellectual property, liability, non-solicitation and disputes continue after termination.</li></ul>`],
      ['Anti-bribery and compliance', `<p>Each party will comply with the Bribery Act, 2016, the Anti-Corruption and Economic Crimes Act, 2003 and applicable sanctions laws, and will not offer, give, request or accept any bribe in connection with the Agreement. Our <a href="/ethics">Anti-Bribery and Ethics Policy</a> applies to our staff and subcontractors.</p>`],
      ['Events outside our control', `<p>Neither party is liable for delay or failure caused by events beyond its reasonable control, such as natural disasters, epidemics, war, civil unrest, government action, power or internet failure, or failures of third-party platforms. The affected party will tell the other promptly and do what it reasonably can to limit the effect. If the event lasts more than 60 days, either party may end the affected Statement of Work.</p>`],
      ['General', `<ul>
        <li><strong>Subcontracting.</strong> We may use subcontractors, remaining responsible for their work.</li>
        <li><strong>Assignment.</strong> Neither party may assign the Agreement without the other&rsquo;s written consent, except to a successor in a corporate reorganisation or sale of business.</li>
        <li><strong>Notices</strong> must be in writing and may be sent by email to the contacts in the Statement of Work.</li>
        <li><strong>Entire agreement.</strong> The Agreement is the whole agreement about its subject and replaces earlier discussions.</li>
        <li><strong>Severability and waiver.</strong> If a provision is unenforceable, the rest continues. Not enforcing a right is not a waiver of it.</li>
        <li><strong>Independent parties.</strong> Nothing in the Agreement makes either party the agent, partner or employer of the other.</li></ul>`],
      ['Governing law and disputes', `<p>The Agreement is governed by the laws of the Republic of Kenya. A party raising a dispute will give the other written notice, and senior representatives will negotiate in good faith for 30 days. If the dispute is not resolved, the parties will refer it to mediation under the rules of the Nairobi Centre for International Arbitration, in Nairobi and in English. Disputes not resolved by mediation within 60 days are subject to the exclusive jurisdiction of the courts of Kenya. Either party may seek urgent injunctive relief at any time.</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'data-processing.html', path: '/data-processing', short: 'Data Processing Terms',
    title: 'Data Processing Terms',
    metaTitle: 'Data Processing Terms | Ardena Platforms Africa Ltd',
    description: 'The terms on which Ardena Platforms Africa Ltd processes personal data on behalf of clients, under section 42 of the Data Protection Act, 2019 of Kenya.',
    summary: 'The contract that applies whenever we handle personal data on a client&rsquo;s behalf, as section 42 of the Data Protection Act, 2019 requires.',
    intro: `These Data Processing Terms form part of the agreement between ${WHO} (the &ldquo;Processor&rdquo;, &ldquo;we&rdquo;) and a client (the &ldquo;Controller&rdquo;, &ldquo;you&rdquo;) whenever we process personal data on your behalf in providing services under our <a href="/terms-of-business">Terms of Business</a>. Words used here have the meanings given in the Data Protection Act, No. 24 of 2019 (the &ldquo;Act&rdquo;) and the Data Protection (General) Regulations, 2021.`,
    sections: [
      ['Roles and scope', `<p>You are the data controller and decide why and how the personal data is processed. We are the data processor and process it only to provide the services. The subject matter, duration, nature and purpose of the processing, the types of personal data and the categories of data subjects are those described in the Statement of Work or, if it is silent, those necessary to provide the services described in it.</p>`],
      ['Your obligations', `<p>You confirm that you have a lawful basis under section 30 of the Act for the processing you instruct, that you have given data subjects the information section 29 requires, that you are registered with the Office of the Data Protection Commissioner where the law requires it, and that your instructions comply with the Act.</p>`],
      ['Processing only on instructions', `<p>We process personal data only on your documented instructions, which are the Agreement and any further written instructions you give, including on transfers outside Kenya. If we believe an instruction breaks the Act, we will tell you and may pause that processing. If the law requires us to process data in another way, we will tell you before doing so unless the law prohibits it.</p>`],
      ['Confidentiality of our people', `<p>Everyone we authorise to process the personal data is bound by a duty of confidentiality and receives only the access they need.</p>`],
      ['Security', `<p>We implement technical and organisational measures appropriate to the risk, as section 41 of the Act requires, including:</p><ul>
        <li>encryption of personal data in transit and, where the systems we control allow it, at rest;</li>
        <li>access controls based on need, unique accounts and multi-factor authentication;</li>
        <li>separation of client environments and data;</li>
        <li>backups and the ability to restore access to data promptly after an incident, where we provide hosting;</li>
        <li>secure development practices, dependency updates and review of changes before release;</li>
        <li>regular review of these measures.</li></ul>`],
      ['Sub-processors', `<p>You authorise us to use sub-processors, such as cloud hosting, email and AI model providers, that are needed to deliver the services. We will list them in the Statement of Work or tell you on request, and give you notice before adding or replacing one so that you can object on reasonable grounds. We impose on each sub-processor data protection obligations at least as protective as these terms, and remain responsible to you for their performance.</p>`],
      ['Transfers outside Kenya', `<p>We will transfer personal data outside Kenya only on your instructions or where a sub-processor you have authorised is located outside Kenya, and only where section 48 of the Act and the Data Protection (General) Regulations, 2021 are satisfied, for example through appropriate contractual safeguards. Where the Act requires the Controller to provide proof of safeguards to the Data Protection Commissioner, we will give you the information you need to do so.</p>`],
      ['Helping you meet data subject requests', `<p>Taking into account the nature of the processing, we will help you respond to requests from data subjects exercising their rights under the Act. If we receive a request directly, we will pass it to you promptly and not respond ourselves unless you instruct us to.</p>`],
      ['Personal data breaches', `<p>We will notify you without undue delay, and in any case within 48 hours, after becoming aware of a personal data breach affecting your data, so that you can meet your own duty under section 43 of the Act to notify the Data Protection Commissioner within 72 hours. Our notice will describe, as far as we know them, the nature of the breach, the data and data subjects affected, the likely consequences and the measures taken or proposed. We will take reasonable steps to contain it and co-operate with your response.</p>`],
      ['Impact assessments and consultation', `<p>We will give you reasonable help with any data protection impact assessment under section 31 of the Act and any consultation with the Data Protection Commissioner relating to the services.</p>`],
      ['Deletion or return at the end', `<p>When the services end, we will, at your choice, return the personal data to you in a commonly used format or delete it, and delete existing copies within 30 days unless Kenyan law requires us to keep them. Backups will be overwritten in their normal cycle and kept secure until then.</p>`],
      ['Records, information and audits', `<p>We keep records of the processing we carry out for you and will make available the information reasonably needed to show compliance with these terms. You may audit our compliance, yourself or through an independent auditor bound by confidentiality, once a year on 30 days&rsquo; notice and at your cost, or at any time after a personal data breach or if the Data Protection Commissioner requires it.</p>`],
      ['Liability and precedence', `<p>The limitation of liability in the Terms of Business applies to these terms. If these terms conflict with the Terms of Business or a Statement of Work on a matter of data protection, these terms prevail.</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'investor-notice.html', path: '/investor-notice', short: 'Investor Relations Notice',
    title: 'Investor Relations Notice',
    metaTitle: 'Investor Relations Notice | Ardena Platforms Africa Ltd',
    description: 'Important legal information about the Investor Relations page and the Ardena Early Partners programme of Ardena Platforms Africa Ltd.',
    summary: 'Important information about our Investor Relations page and Ardena Early Partners: what they are, what they are not, and how investor enquiries are handled.',
    intro: `This notice applies to the <a href="/investors">Investor Relations</a> page and to the Ardena Early Partners programme of ${WHO} (&ldquo;Ardena&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). Please read it before relying on any information on that page or submitting an expression of interest.`,
    sections: [
      ['Not an offer of securities', `<p>Ardena Early Partners is an investor relations and engagement programme. The information on our Investor Relations page is provided for general informational purposes only and does not constitute an offer, invitation or solicitation to purchase or subscribe for shares, securities or other financial instruments, in Kenya or in any other jurisdiction.</p>
        <p>${LEGAL_NAME} is a private company. It does not offer its shares or other securities to the public. The Investor Relations page is not a prospectus, information memorandum or offering document, and it has not been reviewed, approved or registered by the Capital Markets Authority, the Registrar of Companies or any other regulator.</p>`],
      ['What an expression of interest means', `<ul>
        <li>Registering interest is free and entirely non-binding, for you and for us.</li>
        <li>It is not an application for shares, a subscription, an investment commitment or an acceptance of any offer, and it does not create any right, entitlement or priority to invest.</li>
        <li>Submitting the form does not mean you are eligible to invest or that an investment opportunity exists. We may decline to continue any discussion, without giving a reason.</li>
        <li>We do not accept money, deposits or payments of any kind through this website or in connection with an expression of interest. If anyone asks you to pay money to &ldquo;secure&rdquo; an allocation in Ardena, do not pay, and report it to ${mail}.</li></ul>`],
      ['How any investment would happen', `<p>Any future investment would be considered separately, on a private basis, and only:</p><ul>
        <li>in a form and to persons that applicable law permits, including the Companies Act, 2015 and the Capital Markets Act (Cap. 485A) and their regulations;</li>
        <li>after due diligence on both sides, including identity, source-of-funds and other checks we must carry out under the Proceeds of Crime and Anti-Money Laundering Act, 2009 and related laws;</li>
        <li>with the approvals our articles of association, our board and our shareholders require; and</li>
        <li>on the terms of definitive legal documents signed by the parties, such as a subscription agreement, shareholders&rsquo; agreement or convertible instrument.</li></ul>
        <p>Until such documents are signed, nothing said or written by Ardena, its directors or staff creates a binding commitment.</p>`],
      ['No advice and no promise of returns', `<p>Nothing on the Investor Relations page, or in any conversation that follows an enquiry, is investment, financial, legal or tax advice, or a recommendation. Investing in an early-stage private company carries a high level of risk, including the risk of losing all the money invested, and shares in a private company may be difficult or impossible to sell. We make no promise of financial returns, dividends, growth in value, liquidity, a public listing or a future sale of the company. You should take independent professional advice before making any investment decision.</p>`],
      ['Information and forward-looking statements', `<p>We take care to make sure information on the Investor Relations page is accurate when published, and we show company figures only once they have been verified and approved by the company, with the date they relate to. Statements about our plans, ambitions and expansion are forward-looking: they reflect our current intentions, are not guarantees, and may change. We are not obliged to update the page, and no representation or warranty is given about the completeness of the information on it.</p>`],
      ['Investors outside Kenya', `<p>The Investor Relations page is not directed at persons in any jurisdiction where its publication or availability would be unlawful. If you are outside Kenya, you are responsible for complying with the laws of your own jurisdiction, and any investment from outside Kenya would also be subject to the exchange control, tax and foreign investment rules that apply to it.</p>`],
      ['Your personal data', `<p>We use the information you submit to record, review and respond to your enquiry, as described in our <a href="/privacy">Privacy Notice</a>. We do not publish the names of people who register interest, and we do not share investor enquiries outside Ardena and its professional advisers without your consent, unless the law requires it.</p>`],
      ['Confidential information', `<p>We do not publish private financial documents on this website. Where we share non-public information in later discussions, we may ask you to sign a confidentiality agreement first, and you must not use such information to deal in any securities.</p>`],
      ['Governing law', `<p>This notice and any dispute about the Investor Relations page or Ardena Early Partners are governed by the laws of the Republic of Kenya and subject to the exclusive jurisdiction of the courts of Kenya.</p>`],
      ['Contact', `<p>Questions about this notice: ${mail}.</p>`],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    file: 'ethics.html', path: '/ethics', short: 'Anti-Bribery and Ethics',
    title: 'Anti-Bribery and Ethics Policy',
    metaTitle: 'Anti-Bribery and Ethics Policy | Ardena Platforms Africa Ltd',
    description: 'How Ardena Platforms Africa Ltd prevents bribery and corruption and expects its staff, contractors and partners to behave, under the Bribery Act, 2016 of Kenya.',
    summary: 'Our zero-tolerance approach to bribery and corruption, the procedures we use to prevent it, and how to report a concern.',
    intro: `${LEGAL_NAME} (&ldquo;Ardena&rdquo;) does not tolerate bribery or corruption in any form. Section 9 of the Bribery Act, 2016 requires private entities to put in place procedures appropriate to their size, scale and nature of operations to prevent bribery. This policy sets out those procedures. It applies to our directors, employees, contractors and anyone acting for us.`,
    sections: [
      ['What is prohibited', `<ul>
        <li>Offering, promising or giving a bribe, or requesting, agreeing to receive or accepting one, directly or through anyone else, whether to or from a public officer or a private person.</li>
        <li>Facilitation payments, meaning small unofficial payments to speed up a routine government action. They are bribes under Kenyan law and we do not make them.</li>
        <li>Using gifts, hospitality, donations, sponsorships, jobs or favours to improperly influence a decision.</li>
        <li>Recording false or misleading entries in our books, or helping anyone else do so.</li></ul>`],
      ['Gifts and hospitality', `<p>Modest gifts and hospitality given or received openly, in the normal course of business, are allowed if they could not reasonably be seen as influencing a decision. Anything above a token value, anything offered during a tender, procurement or regulatory decision, and anything involving a public officer must be approved in advance by a director and recorded. Cash or cash equivalents are never allowed.</p>`],
      ['Working with public bodies', `<p>Where we bid for or deliver work for a public entity, we follow the Public Procurement and Asset Disposal Act, 2015 and the entity&rsquo;s rules, declare any conflict of interest, and do not seek or use confidential information about other bidders.</p>`],
      ['Partners, suppliers and agents', `<p>We choose partners, suppliers and agents with care, pay them only for genuine services at fair rates, and expect them to follow this policy. Our <a href="/terms-of-business">Terms of Business</a> include anti-bribery obligations, and we may end a relationship with anyone who breaches them.</p>`],
      ['Conflicts of interest', `<p>Staff must declare any personal, financial or family interest that could conflict with their duties to Ardena, and step back from decisions where such a conflict exists.</p>`],
      ['Records and training', `<p>We keep accurate books and records of payments, gifts and hospitality. Everyone who acts for Ardena is told about this policy when they join and reminded of it regularly.</p>`],
      ['Reporting a concern', `<p>If you are asked for a bribe, offered one, or suspect a breach of this policy, report it to ${mail} marked &ldquo;Confidential: ethics&rdquo;. You may also report corruption to the Ethics and Anti-Corruption Commission. The Bribery Act, 2016 requires a person who becomes aware of bribery to report it. We will not tolerate retaliation against anyone who reports a concern in good faith.</p>`],
      ['Consequences', `<p>Breaching this policy is a serious disciplinary matter that may lead to dismissal or the end of a contract, and may be reported to the authorities. Bribery is a criminal offence under the Bribery Act, 2016, carrying heavy fines and imprisonment.</p>`],
    ],
  },
]
