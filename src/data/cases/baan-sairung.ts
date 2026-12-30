import { DESIGNER_ROLE } from '@src/consts';
import { section, type CaseStudyItem } from '../case-study-types';
import cover from '@src/assets/portfolio/covers/baan-sairung.webp';
import mark from '@src/assets/portfolio/baan-sairung/hero.webp';
import handoff from '@src/assets/portfolio/baan-sairung/pose-handoff.webp';
import review from '@src/assets/portfolio/baan-sairung/review.webp';
import limit from '@src/assets/portfolio/baan-sairung/limit.webp';
import confirm from '@src/assets/portfolio/baan-sairung/confirm.webp';

const coverAlt = 'Baan Sairung lending prototype with the loan officer dashboard and mobile member app beneath a large white sairung wordmark';

export const baanSairung: CaseStudyItem = {
  kind: 'case-study',
  slug: 'baan-sairung',
  shortTitle: 'Baan Sairung',
  title: 'Baan Sairung: who decides a loan?',
  summary: 'A cooperative lending prototype. AI helps members prepare a request, members choose when to send it and an officer makes the decision.',
  category: 'Fintech · Lending',
  categories: ['Software Product', 'UX/UI & Mobile', 'AI & Automation', 'Design System'],
  featured: true,
  year: '2026',
  role: DESIGNER_ROLE,
  context: 'Fictional Thai cooperative · interactive prototype',
  tools: 'HTML, CSS, JavaScript, Storybook, Gemini, Blender',
  tags: ['Fintech', 'AI assistant', 'Staff dashboard'],
  team: 'Individual design exercise',
  liveUrl: 'https://bsr-loan-prototype.vercel.app/',
  liveLabel: 'Try the prototype',
  cardBg: '#031913',
  thumbnail: cover,
  thumbnailAlt: coverAlt,
  coverImage: cover,
  coverAlt,
  sections: [
    section('overview', [
      { type: 'callout', label: 'The moment I designed around', text: 'Both guarantors have replied. Is the loan approved? At this point the member hasn’t even sent the request.' },
      { type: 'p', text: 'I designed a Thai member app and the desktop queue behind it. The same application has to tell a member what is missing, an officer what needs checking and both of them who has the next move.' },
      { type: 'note', text: 'บ้านสายรุ้ง (Baan Sairung) is the portfolio title. The original prototype, screenshots and film use บ้านสวนรุ่ง (Baan Suan Rung). The cooperative, accounts and amounts are fictional.' },
      { type: 'loan-film' },
    ]),
    section('discover', [
      { type: 'h3', text: 'Why a faster form could still mean more work' },
      { type: 'p', text: 'In the brief, roughly four in ten applications came back because documents or guarantors were missing. A member could take a photo, invite two people and feel finished. An officer could open the same file and find an unreadable slip and two unanswered invitations.' },
      { type: 'p', text: 'Only six of the forty people in the scenario had completed a loan form in an app on their own. That made me cautious about moving everyone into a long form. I split the work into small steps, kept a route to staff and proposed keeping the existing channels open.' },
      { type: 'note', text: 'These are inputs from the design exercise. I have yet to interview members or observe officers at work.' },
    ]),
    section('define', [
      { type: 'h3', text: 'Give each action an owner' },
      { type: 'cards', items: [
        { title: 'Assistant', text: 'Explain the rule, show its source and prepare a draft. Hand uncertain questions to staff with the member’s permission.' },
        { title: 'Member', text: 'Choose the amount, replace a document, check guarantor replies and explicitly send the request.' },
        { title: 'Officer', text: 'Resolve flagged evidence, enter a decision and reason, then confirm what the member will see.' },
      ] },
      { type: 'p', text: 'I used a simple writing test. If a sentence says “confirmed”, I should be able to point to the person who confirmed it and the exact thing they confirmed. A guarantor can agree to help. Only an officer can decide the loan.' },
    ]),
    section('ideate', [
      { type: 'h3', text: 'What I changed in the supplied screens' },
      { type: 'table', caption: 'Three decisions that changed the flow', head: ['Original idea', 'Risk', 'Replacement'], rows: [
        ['An instant approval promise in chat', 'A member could plan around money nobody has approved.', 'Cite the rule and offer to prepare a request.'],
        ['One tap to confirm a loan', 'Starting a draft could accidentally submit it.', 'Ask for the amount first. Let the member review and send separately.'],
        ['A green AI safety badge', 'An unresolved guarantor can disappear behind a reassuring label.', 'Count open checks, name each one and block approval until resolved.'],
      ] },
      { type: 'images', cols: 2, items: [
        { src: mark, alt: 'Green cooperative emblem and orange assistant wearing an AI badge', caption: 'The cooperative owns the service. The AI badge identifies the assistant inside it.' },
        { src: handoff, alt: 'Nong Rung pointing to a sign offering help from staff', caption: 'A handoff is a visible choice. The member can decide whether to share the conversation.' },
      ] },
    ]),
    section('design', [
      { type: 'h3', text: 'What can I do right now?' },
      { type: 'p', text: 'Switch between the member screens below. Compare Waiting with Ready. The amount stays at ฿60,000. The two replies change which action is available. Open a screen to inspect the Thai copy.' },
      { type: 'loan-states' },
      { type: 'h3', text: 'On the other side of the desk' },
      { type: 'p', text: 'A different sample request, LN-0423, asks for ฿20,000. The payslip contains two plausible figures. A confident prefilled field would hide the most important question on the page.' },
      { type: 'images', items: [
        { src: review, fullSize: true, alt: 'Officer review flags base salary of ฿18,000 and total income of ฿21,400 as possible readings', caption: 'The officer sees both readings beside their source. Approval stays unavailable until the ambiguity is resolved.' },
        { src: limit, fullSize: true, alt: 'An inline warning blocks an amount of ฿25,000 against the ฿20,000 requested', caption: 'Choosing the salary clears one check. Entering ฿25,000 triggers another because it exceeds what this member requested.' },
        { src: confirm, fullSize: true, alt: 'Officer confirmation dialog summarising the member, decision, ฿20,000 amount and reason', caption: 'The last step repeats the decision and amount. The officer can still go back before confirming.' },
      ] },
      { type: 'article', href: '/loan-status-ux/', label: 'อ่านบทความภาษาไทย · ทำไม “ส่งแล้ว” ถึงยังไม่ใช่ “อนุมัติแล้ว”' },
    ]),
    section('validate', [
      { type: 'h3', text: 'Can people explain the status in their own words?' },
      { type: 'p', text: 'The delivery report records 557 automated checks passing. They check the prototype’s behaviour. I still need to find out what people think happened when the orange button disappears.' },
      { type: 'list', items: [
        'With three members, pause at the receipt and ask what has happened, who acts next and whether they can count on the money.',
        'Give the same members a returned application. Watch whether they can identify the one document to replace without starting over.',
        'With two officers, open the ambiguous payslip. Watch which figure they choose and ask them to show the evidence behind it.',
      ] },
      { type: 'note', text: 'This is a proposed five-person study. No participant results are available.' },
    ]),
    section('deliver', [
      { type: 'h3', text: 'What the prototype actually does' },
      { type: 'p', text: 'The assistant uses Gemini to select a prepared reply. If the service is unavailable, the prototype can use local answers or offer help from staff. Document reading, identity and permissions are simulated in the browser. A production system would need independent server-side checks.' },
      { type: 'p', text: 'I connected requirements to use cases, screens and test cases. For example, an engineer checking the amount limit can follow the same request from the review screen to the error and back to confirmation. The handoff also includes component states, design tokens, role permissions and an audit log design.' },
      { type: 'steps', items: [
        { title: 'Open the demo', text: 'Use the sample account on the member home screen.' },
        { title: 'Ask first', text: 'Choose ถามน้องรุ่ง and ask what to prepare.' },
        { title: 'Review a draft', text: 'Compare the checklist with the send action.' },
        { title: 'Switch sides', text: 'On desktop, choose เปิดหลังบ้าน (เจ้าหน้าที่) and open the queue.' },
      ] },
    ]),
    section('outcome', [
      { type: 'h3', text: 'Would fewer requests come back?' },
      { type: 'p', text: 'I proposed a target of fewer than two returns in ten, against roughly four in ten in the fictional brief. The delivered work is a prototype. There is no measured reduction.' },
      { type: 'p', text: 'For a pilot, I would count each first submission once and record whether an officer returned it for missing documents or guarantors. I would establish a baseline with the same definition before comparing channels.' },
      { type: 'callout', label: 'The countercheck', text: 'A stricter form could improve the return rate simply by keeping people from submitting. I would also track stalled drafts, time waiting for guarantors and requests for staff help.' },
    ]),
    section('reflection', [
      { type: 'p', text: 'I took the exercise from the service flow and identity through the interactive screens and handoff. The smallest change I would keep is the verb on the final button. “Send for review” tells the member exactly how far this tap can take them.' },
      { type: 'p', text: 'My next test would start a day later. I would ask a member to reopen the app and work out whether they should wait, remind a guarantor or replace a document. That is where a useful status earns its place.' },
    ]),
  ],
  related: ['loop', 'work-os', 'loopio-design-system'],
};
