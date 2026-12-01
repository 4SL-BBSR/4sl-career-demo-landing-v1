// Policy pages, copied from https://4sl-career.career360ai.com (privacy-policy, terms-conditions, refund-policy).
// Each section: { heading, paragraphs?, list?, after? }  — `after` = paragraphs shown below the list.

const OPERATOR = '4SL Background Check Pvt. Ltd.';

export const policies = {
  'privacy-policy': {
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    intro:
      '4SL Academy respects student privacy. This policy describes how information is handled in connection with Career 360° enrolment, learning and related services.',
    operator: OPERATOR,
    contactTitle: 'Privacy Contact',
    contact: [
      ['Operated by', OPERATOR],
      ['Privacy email', 'sales@4slonline.com'],
      ['Phone', '+91 9124570367'],
    ],
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: ['We may collect the following information when you visit our website, enrol in Career 360°, or use related services:'],
        list: [
          'Name, email address, mobile number, location and account details.',
          'Education, qualifications, skills and career interests where provided.',
          'Enrolment details, payment references, invoices and course progress.',
          'Questions, live-class participation, assessment and certificate eligibility records.',
          'Device, browser, IP address, cookies and website usage information.',
        ],
      },
      {
        heading: 'How Information Is Used',
        paragraphs: ['We may use your information to:'],
        list: [
          'Register and administer student accounts and learning access.',
          'Process payments, issue invoices and provide customer support.',
          'Deliver recorded learning, scheduled classes and eligible certificates.',
          'Handle consent-based self-verification requests where applicable.',
          'Improve programme delivery, maintain platform security and meet legal requirements.',
          'Send optional marketing communications where legally permitted.',
        ],
      },
      {
        heading: 'Payments',
        paragraphs: [
          'Payments are processed through authorised payment service providers. Payment records may include transaction IDs, payment status and related reference details. We do not intend to collect or store your full payment credentials through the academy website.',
          "Never share your OTP, PIN or banking password with academy staff. Enter sensitive payment information only through the authorised payment provider's secure payment interface.",
        ],
      },
      {
        heading: 'Self-Verification',
        paragraphs: [
          'Certain background verification services may require additional documents, personal information and your consent, depending on the agreed scope of the check.',
          "Reports and eligible certificates depend on the agreed verification scope, required documentation, eligibility and verification outcome. Enrolling in Career 360° alone does not establish that a student's background has been verified.",
        ],
      },
      {
        heading: 'SkillTrustAI',
        paragraphs: [
          'Career 360° may include awareness training about SkillTrustAI and its proposed career-related tools and capabilities.',
          'If an actual SkillTrustAI application or any of its features is available separately, its use may be subject to a separate privacy notice, additional terms and applicable consent arrangements. Access to awareness training does not automatically provide access to every application feature.',
        ],
      },
      {
        heading: 'Sharing and Security',
        paragraphs: [
          'We may share relevant information with authorised learning, payment, customer support, communication and verification service providers where necessary to deliver our services, meet legal obligations or address legitimate operational requirements. Appropriate safeguards are intended to protect shared information.',
          'We do not sell student personal information to advertisers. We apply reasonable technical and organisational security measures; however, no online system or method of data transmission can be guaranteed to be entirely risk-free.',
        ],
      },
      {
        heading: 'Retention and Rights',
        paragraphs: [
          'Information is retained for as long as reasonably necessary for learning delivery, account administration, customer support, financial and accounting records, legal obligations and dispute resolution.',
          'Subject to applicable law, students may request access to their personal information, correction of inaccurate details, withdrawal of consent where processing is based on consent, or deletion where permitted. Some records may need to be retained to meet legal or other applicable obligations.',
        ],
      },
      {
        heading: 'Cookies and Third Parties',
        paragraphs: [
          'Our website may use cookies and similar technologies to support essential functionality, understand website usage and improve the user experience. Cookie choices or consent mechanisms will be provided where required by applicable law.',
          'External payment gateways, video-conferencing services and communication platforms may process information under their own privacy policies and practices. We encourage students to review the relevant third-party privacy notices before using those services.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: [
          'Students under 18 must meet applicable parent or guardian consent requirements and any other legal requirements relevant to their enrolment and use of the programme. Information relating to minors will be handled in accordance with applicable law.',
        ],
      },
      {
        heading: 'Changes and Contact',
        paragraphs: [
          'We may update this Privacy Policy from time to time to reflect changes in our services, information-handling practices or legal requirements. Updates will be published on the official website. Students should review this page periodically.',
        ],
      },
    ],
  },

  'terms-conditions': {
    label: 'Terms & Conditions',
    title: 'Terms & Conditions',
    intro:
      'Please review these terms before enrolling in Career 360° – From Village Boy to CEO. By purchasing or accessing the programme, you agree to the applicable published terms and policies.',
    operator: OPERATOR,
    overview:
      'These Terms & Conditions apply to Career 360° – From Village Boy to CEO, offered by 4SL Academy and operated by 4SL Background Check Pvt. Ltd. The benefits available to each student are determined by the package purchased and the applicable published policies.',
    contactTitle: 'Contact Information',
    contact: [
      ['Operated by', OPERATOR],
      ['Support email', 'sales@4slonline.com'],
      ['Phone', '+91 9124570367'],
      ['Official website', 'https://www.4slonline.com'],
    ],
    sections: [
      {
        heading: 'Programme Purpose',
        paragraphs: [
          'Career 360° – From Village Boy to CEO is an educational career-development programme for students, freshers, job seekers and working professionals. It covers career planning, resume building, company research, job applications, interview preparation, workplace skills and professional growth.',
        ],
      },
      {
        heading: 'Included Learning Benefits',
        paragraphs: ['The benefits available under Career 360° depend on the purchased package and its published inclusions. The planned programme benefits include:'],
        list: [
          '25 career-development chapters.',
          'Recorded lessons planned in Hindi, English, Bengali and Gujarati, subject to confirmed language availability.',
          'Career 360° digital e-book.',
          'Scheduled live classes and designated doubt-clearance opportunities.',
          'Course completion certificate, subject to the published completion requirements.',
          'Self-verification benefit and eligible certificate only within the expressly included check scope and applicable eligibility requirements.',
          'Lifetime access to eligible recorded learning resources under the published access terms.',
          'SkillTrustAI awareness training, if included in the purchased package.',
        ],
      },
      {
        heading: 'Fee and Payment',
        paragraphs: [
          'The programme price is ₹999 plus applicable GST. At an assumed GST rate of 18%, the total payable amount is ₹1,178.82. The final checkout page will display the amount payable, including applicable taxes and any separately priced services, before payment is completed. Enrolment is subject to successful payment confirmation.',
        ],
      },
      {
        heading: 'Access',
        paragraphs: [
          'Following successful payment confirmation and account activation, eligible recorded learning materials are intended to be available immediately, subject to technical availability and any disclosed activation requirements. Students are responsible for keeping their login credentials confidential and must not share their accounts with others.',
        ],
      },
      {
        heading: 'Lifetime Access',
        paragraphs: [
          'Lifetime access applies only to the eligible recorded course materials and digital resources defined in the purchased package. It does not automatically include unlimited live classes, personal counselling, new paid programmes, unlimited verification checks or third-party software subscriptions.',
          'The scope and any platform-continuity limitations must be disclosed clearly before enrolment. Nothing in this section is intended to exclude or restrict mandatory consumer rights or remedies.',
        ],
      },
      {
        heading: 'Live Classes',
        paragraphs: [
          'Live sessions are delivered according to the schedule and participation rules published for the purchased package. Session timing, frequency, duration and recording availability should be disclosed before enrolment. Any material changes to promised live-learning benefits will be addressed in accordance with the published terms and applicable law.',
        ],
      },
      {
        heading: 'Certificates',
        paragraphs: [
          'A course completion certificate confirms that the student has met the published course completion criteria. It is not an academic degree, government licence or guarantee of employment.',
          'Verification reports and certificates depend on the agreed check scope, consent, required documentation, eligibility and verification outcomes. Enrolment alone does not establish that a background has been verified.',
        ],
      },
      {
        heading: 'SkillTrustAI',
        paragraphs: [
          'Programme training may introduce proposed or available SkillTrustAI features, such as AI-assisted resume creation, job matching, document management and other career-related tools. Describing a proposed or developing feature does not guarantee access to live software. Availability, access requirements and any separate terms will depend on the specific product and purchased package.',
        ],
      },
      {
        heading: 'Student Responsibilities',
        paragraphs: ['Students agree to:'],
        list: [
          'Provide accurate registration, contact and education details.',
          'Use learning materials lawfully and for personal learning.',
          'Not resell, reproduce or redistribute programme materials without authorisation.',
          'Communicate respectfully with instructors and other participants.',
          'Keep account credentials secure and not share accounts.',
          'Not falsify, alter or misrepresent verification records or certificates.',
        ],
      },
      {
        heading: 'Intellectual Property',
        paragraphs: [
          'Course videos, e-books, presentations, written materials, logos and academy branding remain the property of their respective rights holders. Enrolment grants the student a limited, personal, non-exclusive and non-transferable licence to access and use the included learning resources for educational purposes. Unauthorised copying, resale, redistribution, public broadcasting or commercial use is prohibited, subject to rights permitted by applicable law.',
        ],
      },
      {
        heading: 'No Job Guarantee',
        paragraphs: [
          'Career 360° provides educational content and career-development guidance. It does not guarantee interviews, employment, placement, promotions, salaries, financial returns or any specific career outcome. Individual results depend on factors including skills, experience, effort, market conditions and employer decisions.',
        ],
      },
      {
        heading: 'Technical Changes and Refunds',
        paragraphs: [
          'Reasonable platform maintenance, technical updates and changes to course materials may occur. Material changes to purchased benefits will be handled transparently and in accordance with applicable consumer rights and legal requirements.',
          'Cancellation and refund requests are governed by the published Refund & Cancellation Policy, subject to applicable law. Students should review that policy before purchasing the programme.',
        ],
      },
      {
        heading: 'Law and Support',
        paragraphs: [
          'These terms are governed by applicable Indian law, without limiting any mandatory consumer rights or remedies available under that law. Disputes will be addressed through the appropriate legal or consumer redressal mechanisms.',
        ],
      },
    ],
  },

  'refund-policy': {
    label: 'Refund Policy',
    title: 'Refund & Cancellation Policy',
    intro:
      'Review the proposed refund eligibility, cancellation procedure, payment resolution process and applicable conditions for the Career 360° programme.',
    operator: OPERATOR,
    overview:
      'This proposed Refund & Cancellation Policy applies to enrolment in Career 360°, offered by 4SL Academy and operated by 4SL Background Check Pvt. Ltd. Refund requests will be reviewed under the final approved policy and applicable law.',
    contactTitle: 'Contact Information',
    contact: [
      ['Operated by', OPERATOR],
      ['Refund and support email', 'sales@4slonline.com'],
      ['Phone', '+91 9124570367'],
    ],
    sections: [
      {
        heading: 'Price',
        paragraphs: [
          'Career 360° costs ₹999 plus applicable GST. At an assumed GST rate of 18%, the total payable amount is ₹1,178.82. The final amount, including applicable taxes and any other disclosed charges, will be confirmed at checkout.',
        ],
      },
      {
        heading: 'Before Access Is Activated',
        paragraphs: [
          "Proposed rule: Students may request cancellation before digital course access is activated or the learning materials are made available. Requests should be submitted through official support with the student's registered details and payment reference. Eligibility will be assessed under the final published policy and applicable law.",
        ],
      },
      {
        heading: 'After Digital Access',
        paragraphs: [
          'Because Career 360° provides digital learning content, purchases are generally intended to be non-refundable once access is activated and the learning materials are made available.',
          'Exceptions may apply where required by law, where purchased services are not delivered as promised, or where qualifying technical or billing issues remain unresolved. Nothing in this policy is intended to exclude or restrict statutory consumer rights or remedies.',
        ],
      },
      {
        heading: 'Duplicate or Incorrect Payments',
        paragraphs: [
          'Confirmed duplicate deductions, excess charges or other payment errors will be reviewed using the available transaction records. Where a refund is due, it will be processed through the appropriate payment process, subject to verification and applicable requirements.',
        ],
      },
      {
        heading: 'Access Not Received',
        paragraphs: [
          'If payment succeeds but course access is unavailable, contact support with your registered details and transaction reference. The team will investigate the payment and work to restore access. If the purchased service cannot be delivered, an appropriate refund or other remedy will be considered in accordance with applicable law and the final published policy.',
        ],
      },
      {
        heading: 'Live Classes',
        paragraphs: [
          'Missing an available scheduled live class does not automatically qualify for a refund. However, a material failure to deliver a purchased live-learning benefit will be reviewed separately, taking into account the circumstances, any available alternative delivery and applicable consumer-law requirements.',
        ],
      },
      {
        heading: 'Certificates and Verification',
        paragraphs: [
          'Course certificates are subject to the applicable programme completion requirements. Verification reports and certificates depend on the agreed checks, eligibility, required documentation and verification outcomes.',
          'An unfavourable result from a properly completed verification check does not, by itself, establish grounds for a refund. Separately paid verification checks that are not delivered will be assessed under their applicable terms and legal requirements.',
        ],
      },
      {
        heading: 'Request Procedure',
        paragraphs: ['Submit your refund or cancellation request by email using the contact details below. Include the information necessary for the team to identify and review your transaction.'],
        listTitle: 'Information to include',
        list: [
          'Registered name and contact details.',
          'Programme name: Career 360°.',
          'Payment date and transaction reference.',
          'Reason for the refund or cancellation request.',
          'Relevant supporting evidence, where applicable.',
        ],
        after: ['Email: sales@4slonline.com'],
      },
      {
        heading: 'Processing Time',
        paragraphs: [
          'Proposed target: approved refunds will ordinarily be processed to the original payment method, where supported, within 7–10 working days after approval. Actual crediting times may vary depending on the bank and payment provider. Any mandatory legal timelines will prevail over the proposed processing target.',
        ],
      },
      {
        heading: 'Disputes and Updates',
        paragraphs: [
          'Report unauthorised transactions, duplicate deductions or incorrect charges promptly to official support and, where appropriate, your bank or payment provider.',
          'The policy applicable at the time of purchase will govern the transaction, subject to applicable law. Updates to this policy will be published on the official website and will not remove statutory rights.',
        ],
      },
    ],
  },
};

export const POLICY_SLUGS = Object.keys(policies);
