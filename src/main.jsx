import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  Check,
  ChevronRight,
  PhoneCall,
  Sparkles,
  TrendingDown,
  Zap
} from 'lucide-react';
import './styles.css';

const demoExamples = [
  {
    name: 'Bakery',
    category: 'Local Business Example',
    video: 'https://storage.googleapis.com/msgsndr/NxjWEbY9IbCk9NJHhTKT/media/6790611baccdd17c0b870257.mp4',
    poster: 'https://storage.googleapis.com/msgsndr/NxjWEbY9IbCk9NJHhTKT/media/67872c97b6ea2b3ebb2476b2.jpeg'
  },
  {
    name: 'HVAC',
    category: 'Home Services Example',
    video: 'https://storage.googleapis.com/msgsndr/NxjWEbY9IbCk9NJHhTKT/media/679062335d20c831e2750c56.mp4',
    poster: 'https://storage.googleapis.com/msgsndr/NxjWEbY9IbCk9NJHhTKT/media/67872c9d1842f2f796e67970.jpeg'
  },
  {
    name: 'Optical Shop',
    category: 'Professional Services Example',
    video: 'https://storage.googleapis.com/msgsndr/NxjWEbY9IbCk9NJHhTKT/media/6790626f6debaddd15344704.mp4',
    poster: 'https://storage.googleapis.com/msgsndr/NxjWEbY9IbCk9NJHhTKT/media/67872ca11842f250e2e67974.jpeg'
  }
];

const pricingPlans = [
  {
    name: 'Pro',
    description: 'Replace voicemail and automate reviews with AI response.',
    monthlyPrice: '$397',
    annualPrice: '$3970',
    annualSavings: '$794 Savings',
    includes: 'Everything you get in this plan',
    features: ['AI Voice Employee (basic)', 'AI Voice Webchat Widget', 'Reviews w/Automated Response', 'Chat support']
  },
  {
    name: 'Premium',
    description: 'Everything in Pro + advanced AI Voice, AI Chat, AI Webchat, 2-way text, CRM, and mobile app.',
    monthlyPrice: '$697',
    annualPrice: '$6970',
    annualSavings: '$1,394 Savings',
    includes: 'Everything in Pro plus...',
    features: [
      'AI Voice Employee (advanced)',
      'Reviews w/Automated Response',
      'Live Call Transfers',
      'AI Voice Webchat Widget',
      'AI Chat Employee',
      'AI Live Chat/Webchat',
      '2 Way Texting',
      'CRM',
      'Mobile App',
      'Chat support'
    ],
    highlighted: true
  },
  {
    name: 'Elite',
    description: 'Everything in Premium + AI custom actions, AI bookings, AI newsletters, and more.',
    monthlyPrice: '$997',
    annualPrice: '$9970',
    annualSavings: '$1,994 Savings',
    includes: 'Everything in Premium plus...',
    features: [
      'AI Voice Employee (advanced)',
      'Reviews w/Automated Response',
      'Live Call Transfers',
      'AI Voice Webchat Widget',
      'AI Custom Actions',
      'AI Appointment Booking & Reminders',
      'AI Chat Employee',
      'AI Live Chat/Webchat',
      'AI Automated Newsletters',
      '2 Way Texting',
      'CRM',
      'Workflow Automation',
      'Mobile App',
      'Chat support'
    ]
  }
];

const chatTabs = [
  {
    id: 'sms',
    label: 'SMS',
    title: 'AI SMS',
    video: 'https://storage.googleapis.com/msgsndr/s21CqeDq8fGvQhreaGX7/media/679392e5c21e371fc9b25e45.mp4',
    text: 'Your leads are texting. AI Chat engages instantly with inbound SMS, delivering answers, qualifying prospects, and moving them through the sales conversation 24/7. No more missed messages or delayed replies. Just fast, smart conversations that turn curious texters into booked opportunities.'
  },
  {
    id: 'missed-call',
    label: 'Missed Call Text Back',
    title: 'Missed Call Text Back',
    video: 'https://storage.googleapis.com/msgsndr/s21CqeDq8fGvQhreaGX7/media/67938f6e4f0aebf4865314ac.mp4',
    text: 'Most leads will not leave a voicemail. They will call your competitor. With AI-powered missed-call text-back, every unanswered call becomes a new opportunity. The system texts back instantly, starts the conversation, and helps qualify leads automatically.'
  },
  {
    id: 'webchat',
    label: 'Webchat',
    title: 'Webchat',
    video: 'https://storage.googleapis.com/msgsndr/s21CqeDq8fGvQhreaGX7/media/6793f3ffc04d89f2a12c261f.mp4',
    text: 'Your website should do more than look polished. It should convert. AI Chat greets visitors when they land, answers questions, captures contact info, and guides them toward buying decisions around the clock.'
  },
  {
    id: 'meta-ad',
    label: 'Meta Ad',
    title: 'Meta Ad',
    video: 'https://storage.googleapis.com/msgsndr/s21CqeDq8fGvQhreaGX7/media/6793f2508095fd7ed1d96440.mp4',
    text: 'Clicks are expensive. Do not let them go to waste. AI Chat responds quickly when prospects engage with Meta ads, turning curiosity into conversations through Messenger, comments, and follow-up triggers.'
  }
];

const heroVideo = {
  src: 'https://assets.cdn.filesafe.space/NxjWEbY9IbCk9NJHhTKT/media/69e283babc3bf1c99e33e125.mp4',
  poster: 'https://assets.cdn.filesafe.space/NxjWEbY9IbCk9NJHhTKT/media/69e286fe50b9a3263aa76795.png'
};

const featureBase = 'https://storage.googleapis.com/msgsndr/NxjWEbY9IbCk9NJHhTKT/media/';

const featureCards = [
  {
    title: 'Conversation Phone Calls',
    image: `${featureBase}d1b96ff9-f25e-41e9-bb04-f830fba3597e.png`,
    text: 'Live voice conversations with inbound callers, lead capture, qualification, and fast follow-up.'
  },
  {
    title: 'Custom Working Hours',
    image: `${featureBase}6d6ec4bf-443f-4184-b10f-e786b9307a9d.png`,
    text: 'Choose exactly when your AI employee responds, escalates, routes, or collects details.'
  },
  {
    title: 'Route Inbound Calls',
    image: `${featureBase}fca53d16-5dc0-48f8-8aff-c926c69e618d.png`,
    text: 'Transfer calls to the right number at the right moment, including urgent or high-value requests.'
  },
  {
    title: 'Gather Information',
    image: `${featureBase}4cc354de-fece-40f1-918a-12242698ae0d.png`,
    text: 'Collect names, phone numbers, emails, service needs, interests, issues, and buying intent.'
  },
  {
    title: 'Email Summary',
    image: `${featureBase}6793ad1d501e8d3adcded30f.png`,
    text: 'Send your team concise summaries and transcripts after calls so every detail is documented.'
  },
  {
    title: 'Workflow Activation',
    image: `${featureBase}6793ad0ac21e373ef7b275bb.png`,
    text: 'Trigger booking links, service menus, reminders, alerts, review requests, and nurture sequences.'
  },
  {
    title: 'Tone Customization',
    image: `${featureBase}66671f29-7c84-48d2-aeb5-ade2e3cd77bb.png`,
    text: 'Match the voice, tone, and style of your business so the AI feels like part of the team.'
  },
  {
    title: 'Simple Promotion',
    image: `${featureBase}8cf0aebe-5947-426c-8dd5-5daa4124668e.png`,
    text: 'Guide prospects toward your services, offers, next steps, and appointment opportunities.'
  }
];

const benefitStats = [
  { title: 'Missed Calls = Lost Revenue', text: 'Fast response protects the leads that are already trying to reach you.' },
  { title: 'More Conversations = Sales', text: 'Phone, text, chat, and social replies become organized sales conversations.' },
  { title: 'Reviews = Trust + More Sales', text: 'Automated review requests help turn happy customers into local proof.' }
];

const benefitSections = [
  {
    title: 'Maximize phone call engagement',
    eyebrow: 'AI Voice',
    text: 'Turn every inbound call into a qualified opportunity. Thrive Desk can answer questions, gather details, route important conversations, and keep the follow-up moving after the call ends.',
    image: `${featureBase}0cd2d4e9-55c3-4aa6-87cb-805003a58792.png`,
    badge: `${featureBase}d4e7aae0-4fa4-45e3-8450-6b373c22c018.png`
  },
  {
    title: 'Immediately respond to texts and chats',
    eyebrow: 'AI Chat',
    text: 'Prospects do not wait around. AI replies instantly across SMS, webchat, social conversations, and email so interest turns into a real conversation before it goes cold.',
    image: `${featureBase}0f0f5447-0dbf-466d-95e4-1b01318848c4.png`,
    badge: `${featureBase}4e531e8e-8f1a-4598-9b74-65039aa9c257.png`,
    reverse: true
  },
  {
    title: 'Draw in new customers through positive reviews',
    eyebrow: 'Reviews AI',
    text: 'Build credibility after every job with automated review requests and response support that helps your business stand out when local buyers are comparing options.',
    image: `${featureBase}88aefa2b-6cb8-4310-a2be-bd668555990b.png`,
    badge: `${featureBase}a156ace5-16e6-4ebd-b8c3-0bac610379b1.png`
  },
  {
    title: 'Instantly fill your calendar',
    eyebrow: 'Calendar',
    text: 'Move leads from interest to booked appointments with scheduling workflows, confirmation texts, reminders, and clean handoffs for your team.',
    image: `${featureBase}f13cd426-61d2-4dad-81ed-982f7dfa8690.png`,
    badge: `${featureBase}a3c56176-7b03-4d63-93ff-1394a8609845.png`,
    reverse: true
  },
  {
    title: 'AI powered CRM in the palm of your hands',
    eyebrow: 'Mobile App',
    text: 'Track leads, conversations, opportunities, tasks, and customer activity from a mobile dashboard your team can actually use in the flow of the day.',
    image: `${featureBase}e43bd4a9-5fb0-4ac0-899f-bc232d12d2e9.png`,
    badge: `${featureBase}6787e728c1fcd4891f218cd2.png`
  },
  {
    title: 'Everything to streamline and grow your business',
    eyebrow: 'Workflow AI',
    text: 'Use connected workflows for lead follow-up, service links, newsletters, reminders, owner alerts, and customer communication without adding more manual admin work.',
    image: `${featureBase}0f0f5447-0dbf-466d-95e4-1b01318848c4.png`,
    badge: `${featureBase}4e531e8e-8f1a-4598-9b74-65039aa9c257.png`,
    reverse: true
  }
];

const faqs = [
  {
    q: 'What are AI Employees?',
    a: 'AI Employees are digital systems designed to handle business tasks like lead qualification, appointment scheduling, customer service, review requests, and follow-up so your team can respond faster and stay focused.'
  },
  {
    q: 'How do AI Voice and AI Chat Employees work?',
    a: 'AI Voice Employees interact with customers over the phone using natural language. AI Chat Employees engage through SMS, webchat, email, and social channels to answer questions, capture details, and move people toward the next step.'
  },
  {
    q: 'What are the benefits of using AI Employees for my business?',
    a: 'They help provide 24/7 availability, reduce missed calls, increase customer engagement, organize conversations, and let your staff focus on higher-value work that needs a human touch.'
  },
  {
    q: 'Are AI Employees capable of handling industry-specific tasks?',
    a: 'Yes. Thrive Desk can customize AI Employees around your services, offers, policies, common questions, booking process, and customer journey so the workflow fits your business.'
  },
  {
    q: 'How do AI Employees integrate with my existing systems?',
    a: 'The setup can connect with your CRM, calendar, forms, notifications, and customer communication workflows so leads and conversations stay organized instead of scattered across tools.'
  },
  {
    q: 'Is customer data secure with AI Employees?',
    a: 'Customer data should be handled with secure workflows, appropriate access controls, and practical data-minimization rules. During setup, we define what the AI can collect, where it goes, and when a human should take over.'
  },
  {
    q: 'Can AI Employees handle multiple customer interactions simultaneously?',
    a: 'Yes. AI Employees can manage many conversations at the same time, which helps prevent wait times when multiple people call, text, or chat with your business at once.'
  },
  {
    q: 'Do AI Employees sound natural, or do they sound robotic?',
    a: 'Modern AI voices use natural language processing and speech synthesis to sound conversational. We tune the prompts, tone, and handoff rules so the experience feels clear and useful.'
  },
  {
    q: 'Can I choose the gender of my AI Employee’s voice?',
    a: 'Yes. You can choose a voice style that fits your brand, including male or female voice options where available.'
  },
  {
    q: 'What voice options are available for AI Employees?',
    a: 'Voice options can include different tones, accents, pacing, and styles. The goal is to choose a voice that feels appropriate for your business and customer base.'
  },
  {
    q: 'Can I have different AI voices for different customer interactions?',
    a: 'Yes. Different workflows can use different voice styles, such as one approach for sales inquiries and another for support, scheduling, or after-hours calls.'
  },
  {
    q: 'How do I get started with AI Employees for my business?',
    a: 'Start with a personalized demo and strategy session. We’ll map your missed-lead opportunities, identify the best AI employee workflow, and outline the build scope for your business.'
  }
];

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

function RevenueCalculator() {
  const [missedCalls, setMissedCalls] = useState(20);
  const [saleValue, setSaleValue] = useState(300);
  const [closeRate, setCloseRate] = useState(30);

  const results = useMemo(() => {
    const weekly = missedCalls * (closeRate / 100) * saleValue;
    return {
      weekly,
      monthly: weekly * 4.33,
      yearly: weekly * 52
    };
  }, [missedCalls, saleValue, closeRate]);

  return (
    <div className="biz-calc-wrapper">
      <div className="biz-calc-grid">
        <div className="biz-calc-card">
          <div className="biz-calc-input-group">
            <div className="biz-calc-label-row">
              <label className="biz-calc-label" htmlFor="input-calls">
                <PhoneCall size={16} />
                Missed Calls Per Week
              </label>
              <span className="biz-calc-badge">{missedCalls}</span>
            </div>
            <input
              type="range"
              id="input-calls"
              className="biz-calc-slider"
              min="0"
              max="300"
              value={missedCalls}
              onChange={(event) => setMissedCalls(Number(event.target.value))}
            />
            <div className="biz-calc-range-labels">
              <span>0</span>
              <span>300</span>
            </div>
            <p className="biz-calc-helper-text">Businesses miss 28%-62%+ of inbound calls on average.</p>
          </div>

          <div className="biz-calc-input-group">
            <div className="biz-calc-label-row">
              <label className="biz-calc-label" htmlFor="input-sale">
                <span className="dollar-icon">$</span>
                Average Sale Value
              </label>
            </div>
            <div className="biz-calc-input-wrapper">
              <span className="biz-calc-input-icon">$</span>
              <input
                type="number"
                id="input-sale"
                className="biz-calc-input"
                min="0"
                max="10000"
                value={saleValue}
                onChange={(event) => setSaleValue(Number(event.target.value))}
              />
            </div>
          </div>

          <div className="biz-calc-input-group last">
            <div className="biz-calc-label-row">
              <label className="biz-calc-label" htmlFor="input-close">
                <Zap size={16} />
                Close Rate
              </label>
              <span className="biz-calc-badge">{closeRate}%</span>
            </div>
            <input
              type="range"
              id="input-close"
              className="biz-calc-slider"
              min="1"
              max="100"
              value={closeRate}
              onChange={(event) => setCloseRate(Number(event.target.value))}
            />
            <div className="biz-calc-range-labels">
              <span>1%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        <div className="biz-calc-result-card">
          <div className="biz-calc-icon-down">
            <TrendingDown size={24} />
          </div>
          <h3 className="biz-calc-result-title">Revenue Going to Your Competition</h3>
          <div className="biz-calc-huge-number">{formatCurrency(results.yearly)}</div>
          <p className="biz-calc-result-subtitle">Per Year in Missed Calls</p>

          <div className="biz-calc-stats-grid">
            <div className="biz-calc-stat-box">
              <p className="biz-calc-stat-label">Weekly Missed</p>
              <p className="biz-calc-stat-value">{formatCurrency(results.weekly)}</p>
            </div>
            <div className="biz-calc-stat-box">
              <p className="biz-calc-stat-label">Monthly Missed</p>
              <p className="biz-calc-stat-value">{formatCurrency(results.monthly)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatEmployeeTabs() {
  const [activeTab, setActiveTab] = useState(chatTabs[0].id);
  const activeIndex = chatTabs.findIndex((tab) => tab.id === activeTab);
  const active = chatTabs[activeIndex] || chatTabs[0];

  return (
    <div className="chat-tabs">
      <div className="chat-tab-menu" role="tablist" aria-label="AI Chat Employee channels">
        <div className="chat-tab-slider" style={{ transform: `translateX(${activeIndex * 100}%)` }} />
        {chatTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={activeTab === tab.id ? 'chat-tab active' : 'chat-tab'}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="chat-tab-content" role="tabpanel">
        <div className="chat-video-shell">
          <video key={active.video} autoPlay muted loop playsInline>
            <source src={active.video} type="video/mp4" />
          </video>
        </div>
        <article className="chat-tab-copy">
          <span>{String(activeIndex + 1).padStart(2, '0')}</span>
          <h3>{active.title}</h3>
          <p>{active.text}</p>
        </article>
      </div>
    </div>
  );
}

function PricingSection() {
  const [billing, setBilling] = useState('monthly');
  const isAnnual = billing === 'annual';

  return (
    <section id="packages" className="section pricing-section">
      <div className="section-heading pricing-heading">
        <span className="section-kicker">Pricing</span>
        <h2>Never miss a call or lead again.</h2>
        <p>One-time build cost based on scope of project. Identified on strategy session.</p>
      </div>

      <div className="pricing-toggle" role="group" aria-label="Billing period">
        <button
          type="button"
          className={!isAnnual ? 'active' : ''}
          onClick={() => setBilling('monthly')}
          aria-pressed={!isAnnual}
        >
          Monthly
        </button>
        <button
          type="button"
          className={isAnnual ? 'active' : ''}
          onClick={() => setBilling('annual')}
          aria-pressed={isAnnual}
        >
          Annual
        </button>
      </div>

      <div className="package-grid">
        {pricingPlans.map((item) => (
          <article className={item.highlighted ? 'package-card highlighted' : 'package-card'} key={item.name}>
            <div className="package-plan-top">
              <span className="plan-name">{item.name}</span>
              <h3>{item.description}</h3>
            </div>
            <div className="price-row">
              <strong>{isAnnual ? item.annualPrice : item.monthlyPrice}</strong>
              <span>/{isAnnual ? 'annual' : 'month'}</span>
            </div>
            {isAnnual && <div className="savings-pill">{item.annualSavings}</div>}
            <p className="package-includes">Includes {item.includes}</p>
            <ul>
              {item.features.map((feature) => (
                <li key={feature}><Check size={16} /> {feature}</li>
              ))}
            </ul>
            <a className="package-button" href="#demo">Get Started</a>
            <p className="package-note">{isAnnual ? 'No contracts - cancel anytime' : 'Never miss a call or lead again!'}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const legalPages = {
  '/terms-of-use': {
    eyebrow: 'Terms of Use',
    title: 'ThriveDesk Terms of Use',
    updated: 'Effective Date: May 9, 2026',
    intro:
      'These Terms of Use govern your access to and use of the ThriveDesk website, content, forms, demos, and related AI employee and automation services.',
    sections: [
      {
        title: 'Agreement to these terms',
        body:
          'By visiting this website, submitting a form, booking a demo, or using any ThriveDesk service, you agree to these Terms of Use. If you do not agree, do not use the website or services.'
      },
      {
        title: 'Website and service use',
        body:
          'You may use this website to learn about ThriveDesk, request information, and contact us about AI employees, automations, lead response, booking, messaging, and review workflows. You agree not to interfere with the website, misuse forms, attempt unauthorized access, or use the site for unlawful purposes.'
      },
      {
        title: 'Accounts, access, and implementation',
        body:
          'Certain services may require access to business accounts, websites, calendars, phone numbers, inboxes, customer relationship tools, advertising channels, or other third-party systems. You are responsible for providing accurate information, maintaining access to your own accounts, and approving any implementation decisions that affect your business.'
      },
      {
        title: 'Service scope and pricing',
        body:
          'Information on this website is for general informational and marketing purposes. Pricing, setup fees, deliverables, timelines, automation scope, support terms, and cancellation terms are confirmed separately in a proposal, checkout page, invoice, or service agreement.'
      },
      {
        title: 'Payments and subscriptions',
        body:
          'If you purchase services from ThriveDesk, you agree to pay all fees associated with the selected service or plan. Subscription fees, usage fees, setup fees, and renewal terms will be disclosed before purchase or in the applicable agreement. Failure to pay may result in paused or terminated service.'
      },
      {
        title: 'No guaranteed results',
        body:
          'ThriveDesk systems are designed to improve responsiveness, follow-up, booking, customer communication, and operational consistency. We do not guarantee specific revenue, lead volume, conversion rates, search rankings, review counts, or business outcomes. Results vary by offer, market, traffic, staff follow-through, customer behavior, and other factors outside our control.'
      },
      {
        title: 'Acceptable use',
        body:
          'You may not use ThriveDesk services to send spam, make unlawful calls, misrepresent your business, violate privacy laws, collect prohibited information, harass individuals, infringe intellectual property rights, or engage in deceptive, abusive, or illegal activity.'
      },
      {
        title: 'Customer content and data',
        body:
          'You are responsible for the accuracy, legality, and rights associated with content, customer lists, prompts, policies, scripts, offers, media, and other materials you provide to ThriveDesk. You grant ThriveDesk permission to use submitted materials as needed to configure, operate, support, and improve the services requested by you.'
      },
      {
        title: 'AI outputs and human oversight',
        body:
          'AI-generated responses may occasionally be incomplete, inaccurate, or unsuitable for a particular customer interaction. You are responsible for reviewing workflows, approving business rules, monitoring performance, and using human oversight where appropriate for your industry, customers, and legal obligations.'
      },
      {
        title: 'Third-party platforms',
        body:
          'ThriveDesk services may connect with communication providers, website platforms, calendars, advertising platforms, payment processors, analytics tools, or other third-party services. Those third-party services are governed by their own terms and policies, and ThriveDesk is not responsible for outages, pricing changes, policy changes, or actions taken by those providers.'
      },
      {
        title: 'Intellectual property',
        body:
          'The ThriveDesk name, logo, branding, website, copy, design, workflows, templates, and related materials are owned by ThriveDesk or used with permission. You may not copy, resell, sublicense, or redistribute ThriveDesk materials without written permission.'
      },
      {
        title: 'Feedback',
        body:
          'If you provide suggestions, testimonials, ideas, or feedback, you allow ThriveDesk to use that feedback to improve, market, and develop the website and services without owing compensation unless a separate written agreement says otherwise.'
      },
      {
        title: 'Disclaimers',
        body:
          'The website and services are provided on an as-available basis. To the fullest extent permitted by law, ThriveDesk disclaims warranties of merchantability, fitness for a particular purpose, non-infringement, uninterrupted operation, and error-free performance.'
      },
      {
        title: 'Limitation of liability',
        body:
          'To the fullest extent permitted by law, ThriveDesk will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, including lost profits, lost revenue, lost data, business interruption, or reputational harm arising from your use of the website or services.'
      },
      {
        title: 'Indemnification',
        body:
          'You agree to defend, indemnify, and hold ThriveDesk harmless from claims, losses, damages, liabilities, costs, and expenses arising from your misuse of the website or services, your violation of these terms, your business content, or your violation of applicable law or third-party rights.'
      },
      {
        title: 'Changes to these terms',
        body:
          'ThriveDesk may update these Terms of Use from time to time. The updated version will be posted on this page with a new effective date. Continued use of the website or services after changes are posted means you accept the updated terms.'
      },
      {
        title: 'Contact',
        body:
          'Questions about these Terms of Use can be sent through the demo request form on this website.'
      },
    ]
  },
  '/privacy-policy': {
    eyebrow: 'Privacy Policy',
    title: 'ThriveDesk Privacy Policy',
    updated: 'Effective Date: May 9, 2026',
    intro:
      'This Privacy Policy explains how ThriveDesk may collect, use, disclose, and safeguard information submitted through this website, demos, forms, and related services.',
    sections: [
      {
        title: 'Information you provide',
        body:
          'We may collect information you submit directly, including your name, email address, phone number, business name, business type, website, service details, customer communication needs, demo requests, messages, and other information you choose to provide.'
      },
      {
        title: 'Information collected automatically',
        body:
          'When you visit the website, we may collect basic technical and usage information such as browser type, device information, IP address, referring pages, pages viewed, time on site, and interactions with forms or buttons. This information helps us understand website performance and improve the user experience.'
      },
      {
        title: 'How ThriveDesk uses information',
        body:
          'We use information to respond to inquiries, schedule demos, prepare recommendations, provide requested services, configure AI employee workflows, support customers, improve our website, communicate with you, process payments where applicable, and comply with legal obligations.'
      },
      {
        title: 'AI employee and automation data',
        body:
          'When ThriveDesk configures AI employee or automation workflows, we may process business information, customer inquiries, call details, text conversations, appointment information, reviews, form submissions, and other workflow data as directed by the business using the service. Businesses remain responsible for ensuring their use of these workflows complies with applicable laws and customer expectations.'
      },
      {
        title: 'Cookies, pixels, and analytics',
        body:
          'The website may use cookies, tracking pixels, analytics tools, or similar technologies to measure traffic, improve marketing, remember preferences, and understand how visitors interact with the website. You can manage cookies through your browser settings.'
      },
      {
        title: 'How information may be shared',
        body:
          'ThriveDesk does not sell personal information. We may share information with service providers, software platforms, payment processors, hosting providers, analytics tools, communication providers, or other vendors as needed to operate the website, respond to inquiries, deliver services, or comply with legal requirements.'
      },
      {
        title: 'Third-party services',
        body:
          'Our website and services may link to or integrate with third-party platforms. Their privacy practices are governed by their own policies. ThriveDesk is not responsible for the privacy, security, or content practices of third-party websites or platforms.'
      },
      {
        title: 'Data retention',
        body:
          'We retain information for as long as needed to respond to inquiries, provide services, maintain business records, resolve disputes, comply with legal obligations, and improve operations. Retention periods may vary depending on the type of information and the reason it was collected.'
      },
      {
        title: 'Data security',
        body:
          'We use reasonable administrative, technical, and organizational safeguards intended to protect information. However, no internet transmission, website, software platform, or storage system can be guaranteed to be completely secure.'
      },
      {
        title: 'Your choices',
        body:
          'You may request that we update, correct, or delete information you have submitted, subject to legal, contractual, technical, and operational limitations. You may also unsubscribe from marketing communications when an unsubscribe option is provided.'
      },
      {
        title: 'Children\'s privacy',
        body:
          'The website and services are intended for businesses and are not directed to children under 13. We do not knowingly collect personal information from children under 13.'
      },
      {
        title: 'Changes to this policy',
        body:
          'ThriveDesk may update this Privacy Policy from time to time. The updated version will be posted on this page with a new effective date. Continued use of the website or services after updates are posted means the revised policy applies.'
      },
      {
        title: 'Contact',
        body:
          'Questions about this Privacy Policy can be sent through the demo request form on this website.'
      },
    ]
  }
};

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/#top" aria-label="Thrive Desk home">
        <img className="brand-logo" src="/TDHeaderlogo.svg" alt="Thrive Desk" />
      </a>
      <nav aria-label="Primary navigation">
        <a href="/#voice-demo">Voice</a>
        <a href="/#chat-employee">Chat</a>
        <a href="/#features">Features</a>
        <a href="/#packages">Pricing</a>
      </nav>
      <a className="header-cta" href="/#demo">
        <span className="desktop-label">Get a Demo</span>
        <span className="mobile-label">Demo</span>
        <ArrowRight size={16} />
      </a>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <img className="footer-logo" src="/TDHeaderlogo.svg" alt="Thrive Desk" />
          <p>
            Thrive Desk builds AI employees and automation systems for local businesses that need
            faster lead response, smarter follow-up, easier booking, and stronger review workflows.
          </p>
        </div>
        <div className="footer-links" aria-label="Footer navigation">
          <a href="/#top">Home</a>
          <a href="/#features">Features</a>
          <a href="/#packages">Pricing</a>
          <a href="/#demo">Contact</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Blockstone Labs DBA Thrive Desk. All rights reserved.</p>
        <div>
          <a href="/terms-of-use">Terms of Use</a>
          <a href="/privacy-policy">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}

function LegalPage({ page }) {
  return (
    <section className="legal-page">
      <div className="legal-shell">
        <a className="legal-back" href="/#top">Back to Home</a>
        <span className="section-kicker">{page.eyebrow}</span>
        <h1>{page.title}</h1>
        <p className="legal-updated">{page.updated}</p>
        <p className="legal-intro">{page.intro}</p>
        <div className="legal-list">
          {page.sections.map((section) => (
            <article key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function App() {
  const legalPage = legalPages[window.location.pathname];

  if (legalPage) {
    return (
      <main>
        <Header />
        <LegalPage page={legalPage} />
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Header />

      <section id="top" className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <Sparkles size={16} />
              AI employees for local business growth
            </div>
            <h1>Never let another lead wait, wander, or disappear.</h1>
            <p>
              Turn your business into a 24/7 profit-generating machine with AI employees that answer
              calls, qualify leads, schedule appointments, manage customer conversations, request
              reviews, and follow up before competitors get the chance.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#demo">
                Build My AI Employee
                <ArrowRight size={18} />
              </a>
              <a className="secondary-button" href="#chat-employee">
                Explore systems
                <ChevronRight size={18} />
              </a>
            </div>
            <div className="proof-row" aria-label="Key business outcomes">
              <span><Check size={16} /> Missed-call recovery</span>
              <span><Check size={16} /> Appointment booking</span>
              <span><Check size={16} /> Review automation</span>
            </div>
          </div>

          <div className="hero-video-card" aria-label="AI employee demo video">
            <video autoPlay muted loop playsInline controls preload="metadata" poster={heroVideo.poster}>
              <source src={heroVideo.src} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <section className="logo-strip" aria-label="Platform connections">
        <span>AI employees for</span>
        <strong>Voice Calls</strong>
        <strong>Calendars</strong>
        <strong>SMS</strong>
        <strong>Webchat</strong>
        <strong>Reviews</strong>
      </section>

      <section id="voice-demo" className="voice-demo">
        <div className="section-heading compact">
          <span className="section-kicker">Voice examples</span>
          <h2>An AI Receptionist For Any Business!</h2>
          <p>Listen to the examples below. The possibilities are endless.</p>
        </div>
        <div className="demo-example-grid">
          {demoExamples.map((example) => (
            <article className="demo-example" key={example.name}>
              <div className="demo-video-frame">
                <video controls preload="metadata" poster={example.poster}>
                  <source src={example.video} type="video/mp4" />
                </video>
              </div>
              <div className="demo-example-copy">
                <h3>{example.name}</h3>
                <span>{example.category}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="revenue-section">
        <div>
          <span className="section-kicker">Calculate your missed revenue</span>
          <h2>Every missed call could be a missed customer.</h2>
          <p>See how much money slips through the cracks when prospects call, hang up, and move on.</p>
        </div>
        <RevenueCalculator />
      </section>

      <section id="chat-employee" className="chat-employee-section">
        <div className="section-heading">
          <span className="section-kicker">AI Chat Employee</span>
          <h2>Engage leads and customers across every high-intent channel.</h2>
          <p>Fast, smart conversations that answer questions, qualify interest, and move people toward a booked appointment.</p>
        </div>
        <ChatEmployeeTabs />
      </section>

      <section id="features" className="section features-section">
        <div className="section-heading compact">
          <span className="section-kicker">Features</span>
          <h2>All the features you need in one place.</h2>
          <p>
            Access everything you need to optimize and simplify the front desk workflow:
            conversations, routing, booking, reviews, follow-up, and team visibility.
          </p>
        </div>
        <div className="feature-grid">
          {featureCards.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-media">
                <img src={feature.image} alt="" loading="lazy" />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>

        <div className="feature-stats-panel">
          <div>
            <span className="section-kicker">Why use Thrive Desk?</span>
            <h3>Speed to lead drives sales, and reviews close the loop.</h3>
          </div>
          <div className="feature-stat-grid">
            {benefitStats.map((stat) => (
              <article key={stat.title}>
                <h4>{stat.title}</h4>
                <p>{stat.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="benefit-stack">
          {benefitSections.map((benefit) => (
            <article className={benefit.reverse ? 'benefit-row reverse' : 'benefit-row'} key={benefit.title}>
              <div className="benefit-visual">
                <img className="benefit-badge" src={benefit.badge} alt="" loading="lazy" />
                <img className="benefit-image" src={benefit.image} alt="" loading="lazy" />
              </div>
              <div className="benefit-copy">
                <span>{benefit.eyebrow}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PricingSection />

      <section id="faq" className="section faq-section">
        <div className="section-heading compact">
          <span className="section-kicker">Frequently Asked Questions</span>
          <h2>Answers to some of our most common questions.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.q} open={faq.q === 'What are AI Employees?'}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="demo" className="demo-cta">
        <div>
          <span className="section-kicker">Free personalized demo</span>
          <h2>See what an AI employee would do inside your business.</h2>
          <p>
            We’ll map your highest-value missed opportunity, show the workflow, and outline how an AI
            employee can answer, qualify, book, follow up, and request reviews for your business.
          </p>
        </div>
        <form className="demo-form">
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Business email
            <input type="email" name="email" placeholder="you@company.com" />
          </label>
          <label>
            Business type
            <input type="text" name="business" placeholder="Roofing, med spa, dental..." />
          </label>
          <button type="button">
            Request Demo
            <ArrowRight size={18} />
          </button>
        </form>
      </section>

      <Footer />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
