export interface LegalDoc {
  title: string
  updated: string
  intro: string
  sections: { heading: string; body: string[] }[]
}

const UPDATED = '12 December 2026'
const CONTACT =
  'Monish Hair Solution, Beside LIC Office, Awadhpuri Colony, Beniganj, Faizabad (Ayodhya), Uttar Pradesh 224001. You can also message us on WhatsApp using the booking buttons on this website.'

export const privacy: LegalDoc = {
  title: 'Privacy Policy',
  updated: UPDATED,
  intro:
    'This policy explains what information this website collects when you request an appointment with Monish Hair Solution, how it is used, and the choices you have.',
  sections: [
    {
      heading: 'Who we are',
      body: [
        'Monish Hair Solution is a men’s grooming and hair solutions studio in Ayodhya (Faizabad), Uttar Pradesh. In this policy, “we”, “us” and “our” mean Monish Hair Solution.',
      ],
    },
    {
      heading: 'Information we collect',
      body: [
        'Only what you type into the appointment form: your name, mobile number, the service you want, your preferred date and time, and any optional notes.',
        'We do not ask for payment details, passwords, government ID numbers or any account details on this website, and there is no user account or login.',
      ],
    },
    {
      heading: 'How your information is used',
      body: [
        'When you submit the form, this website opens WhatsApp on your device with a pre-written message containing the details above. Nothing is sent until you press send inside WhatsApp.',
        'This website does not store the form details on its own server or database. We use the message only to reply to your request, confirm or reschedule your appointment, and provide the service you asked for.',
      ],
    },
    {
      heading: 'Third parties',
      body: [
        'WhatsApp (operated by Meta) delivers your message and handles it under its own terms and privacy policy.',
        'To display this website, your browser loads fonts from Google Fonts and photographs from Unsplash. These providers may receive technical information such as your IP address and browser type, as they do for any website you visit.',
      ],
    },
    {
      heading: 'Cookies and tracking',
      body: [
        'This website does not set cookies of its own and does not use advertising or analytics trackers. If that changes, this policy will be updated.',
      ],
    },
    {
      heading: 'How long we keep information',
      body: [
        'Appointment messages remain in the salon’s WhatsApp conversation for as long as needed to manage your appointments and follow-up care, unless you ask us to delete them.',
      ],
    },
    {
      heading: 'Your choices',
      body: [
        'You may ask us to correct or delete the information you sent us, or tell us you no longer wish to be contacted, by messaging the salon. We will act on reasonable requests.',
      ],
    },
    {
      heading: 'Children',
      body: [
        'This website is not directed at children, and we do not knowingly collect their information through it.',
      ],
    },
    {
      heading: 'Changes to this policy',
      body: [
        'We may update this policy from time to time. The “last updated” date at the top shows the latest version.',
      ],
    },
    { heading: 'Contact us', body: [CONTACT] },
  ],
}

export const terms: LegalDoc = {
  title: 'Terms of Use',
  updated: UPDATED,
  intro:
    'By using this website you agree to these terms. If you do not agree, please do not use the website.',
  sections: [
    {
      heading: 'About this website',
      body: [
        'This website provides information about Monish Hair Solution’s services and lets you send an appointment request. It is for general information and does not create a contract by itself.',
      ],
    },
    {
      heading: 'Appointments',
      body: [
        'Submitting the form sends a request only. Your appointment is not confirmed until the salon replies and confirms a time with you.',
        'We may contact you to confirm, change or decline a time slot, for example because of availability.',
      ],
    },
    {
      heading: 'Services and prices',
      body: [
        'Prices shown are indicative starting prices. The final price can vary by hair length, product and treatment, so please confirm with the salon before booking.',
        'Hair patch, wig and other hair solution services require a consultation. Results and suitability differ from person to person.',
      ],
    },
    {
      heading: 'Your responsibilities',
      body: [
        'Please give accurate contact details and do not use the website for anything unlawful, misleading or harmful, or to send spam or abusive messages to the salon.',
      ],
    },
    {
      heading: 'Intellectual property',
      body: [
        'The design, text and branding of this website belong to Monish Hair Solution or its licensors. Photographs may be sample images supplied by third parties. You may not copy or reuse them without permission.',
      ],
    },
    {
      heading: 'Third-party services',
      body: [
        'Booking opens WhatsApp, which is a third-party service governed by its own terms. We are not responsible for its availability or how it handles your data.',
      ],
    },
    {
      heading: 'Disclaimer and liability',
      body: [
        'The website is provided “as is”. We try to keep information accurate and up to date but do not guarantee it is always complete or error-free.',
        'To the extent permitted by law, Monish Hair Solution is not liable for losses arising from your use of the website or from reliance on the information on it.',
      ],
    },
    {
      heading: 'Governing law',
      body: ['These terms are governed by the laws of India.'],
    },
    {
      heading: 'Changes to these terms',
      body: [
        'We may update these terms from time to time. Continued use of the website means you accept the updated terms.',
      ],
    },
    { heading: 'Contact us', body: [CONTACT] },
  ],
}
