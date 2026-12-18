import type { CaseStudyItem } from '../case-study-types';
import { section } from '../case-study-types';
import dsDash from '@src/assets/portfolio/cases/dropstock-dashboard.jpg';
import dsProducts from '@src/assets/portfolio/cases/dropstock-products.jpg';
import dsOrders from '@src/assets/portfolio/cases/dropstock-orders.jpg';
import dsSignup from '@src/assets/portfolio/cases/dropstock-signup.jpg';
import dsModal from '@src/assets/portfolio/cases/dropstock-modal.jpg';
import dsSwagger from '@src/assets/portfolio/cases/dropstock-swagger.jpg';
import dkHome from '@src/assets/portfolio/cases/desket-home.jpg';
import dkFilter from '@src/assets/portfolio/cases/desket-filter.jpg';
import dkArticle from '@src/assets/portfolio/cases/desket-article.jpg';
import dkPhone from '@src/assets/portfolio/cases/desket-phone.jpg';
import twPhone from '@src/assets/portfolio/cases/ticketwise-phone.jpg';
import twTable from '@src/assets/portfolio/cases/ticketwise-table.jpg';
import twLogin from '@src/assets/portfolio/cases/ticketwise-login.jpg';
import coverDropstock from '@src/assets/portfolio/covers/dropstock.webp';
import coverDesketTicketwise from '@src/assets/portfolio/covers/desket-ticketwise.webp';

export const dropstock: CaseStudyItem = {
  kind: 'case-study',
  slug: 'dropstock',
  shortTitle: 'DropStock',
  title: 'DropStock: inventory and orders for three roles',
  summary:
    'A full-stack inventory system with an Angular interface, a .NET 8 API and different access for administrators, managers and users.',
  category: 'Software Product',
  categories: ['Software Product', 'UX/UI & Mobile'],
  featured: false,
  year: '2024',
  role: 'Product Designer & Full-stack Developer',
  context: 'Software development project',
  tools: 'Figma, Angular 18, Angular Material, .NET 8, PostgreSQL, Swagger',
  tags: ['Angular 18', '.NET 8', 'PostgreSQL', 'JWT roles'],
  team: 'Individual project',
  cardBg: '#faf9f5',
  thumbnail: coverDropstock,
  thumbnailAlt: 'Large dropstock wordmark on a blue glow over the sales dashboard and orders table',
  coverImage: coverDropstock,
  coverAlt: 'Large dropstock wordmark on a blue glow over the sales dashboard and orders table',
  sections: [
    section('overview', [
      { type: 'p', text: 'DropStock brings products, orders, suppliers and customers into one back office. I designed the interface and built both the Angular application and the API.' },
      { type: 'images', items: [{ src: dsDash, alt: 'DropStock dashboard in Thai', caption: 'Dashboard with sales, products and recent orders. Data shown is sample data.' }] },
    ]),
    section('discover', [
      { type: 'p', text: 'This project started from a functional scope and not from user research. The scope covers the daily tasks of a shop: add a product, check stock, follow an order and look up a customer.' },
      { type: 'note', text: 'No user interviews or tests are claimed for this case.' },
    ]),
    section('define', [
      { type: 'callout', label: 'Problem', text: 'How might one system show each role what they need, without giving everyone the power to change stock?' },
      { type: 'table', caption: 'Roles in the system', head: ['Role', 'Main need'], rows: [
        ['Admin', 'Manage users and all data'],
        ['Manager', 'Manage products, stock and orders'],
        ['User', 'See and work with assigned information'],
      ] },
    ]),
    section('ideate', [
      { type: 'steps', items: [
        { title: 'Sign in', text: 'The role is read from the account' },
        { title: 'Dashboard', text: 'See what needs attention' },
        { title: 'List', text: 'Search, filter and compare' },
        { title: 'Edit', text: 'Change in a dialog, stay in context' },
      ] },
    ]),
    section('design', [
      { type: 'images', cols: 2, items: [
        { src: dsProducts, alt: 'DropStock product list', caption: 'Product list with stock status.' },
        { src: dsOrders, alt: 'DropStock order list', caption: 'Order list with coloured status labels.' },
        { src: dsModal, alt: 'DropStock add product dialog', caption: 'Adding a product in a dialog keeps the list in view.' },
        { src: dsSignup, alt: 'DropStock sign up page with role field', caption: 'Sign-up includes the role.' },
      ] },
    ]),
    section('validate', [
      { type: 'p', text: 'The API is documented in Swagger, where each endpoint can be called and checked. No usability test record exists for this project, so none is claimed.' },
    ]),
    section('deliver', [
      { type: 'p', text: 'The front-end uses Angular 18 standalone components and Angular Material. The .NET 8 API uses PostgreSQL, JWT sign-in and role-based access. Images are stored in Cloudinary.' },
      { type: 'images', items: [{ src: dsSwagger, alt: 'DropStock API documentation in Swagger', caption: 'API groups include authentication, category, chat, customer, order, payment, product and supplier.' }] },
    ]),
    section('outcome', [
      { type: 'p', text: 'The result is a working full-stack system with documented endpoints. It has no published usage data.' },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'Brand, UI, front-end, API and database.' },
        { title: 'What I learned', text: 'Designing roles together with the API avoids screens that show actions the user cannot complete.' },
        { title: 'What I would improve', text: 'Let an administrator assign roles, instead of asking for one during sign-up.' },
      ] },
    ]),
  ],
  related: ['gofit-app', 'desket-ticketwise', 'lunio-design-system'],
};

export const desketTicketwise: CaseStudyItem = {
  kind: 'case-study',
  slug: 'desket-ticketwise',
  shortTitle: 'Desket & TicketWise',
  title: 'Desket & TicketWise: a furniture store and a support desk',
  summary:
    'Two web projects: a WooCommerce furniture store and a .NET Blazor app for tracking support tickets.',
  category: 'E-commerce',
  categories: ['E-commerce', 'Software Product'],
  featured: false,
  year: '2024',
  role: 'Web Developer & Digital Designer',
  context: 'Website and software development projects',
  tools: 'WordPress, WooCommerce, .NET 8 Blazor, MudBlazor, SQL Server',
  tags: ['WooCommerce', '.NET Blazor', 'SQL Server'],
  team: 'Individual projects',
  cardBg: '#faf9f5',
  thumbnail: coverDesketTicketwise,
  thumbnailAlt: 'Large desket wordmark on a blue glow over the Desket store home page and the TicketWise sign-in screen',
  coverImage: coverDesketTicketwise,
  coverAlt: 'Large desket wordmark on a blue glow over the Desket store home page and the TicketWise sign-in screen',
  sections: [
    section('overview', [
      { type: 'p', text: 'Desket is an online furniture store. TicketWise is an internal tool for support teams. They solve different problems, but both depend on helping people find the right item in a long list.' },
    ]),
    section('discover', [
      { type: 'p', text: 'Both were development projects with a defined scope. The structure follows familiar store and service desk patterns, so people do not have to learn a new layout.' },
      { type: 'note', text: 'No user research is claimed for these projects.' },
    ]),
    section('define', [
      { type: 'cards', items: [
        { title: 'Desket', text: 'Help shoppers move from an inspiring image to a product that fits their room and budget.' },
        { title: 'TicketWise', text: 'Help a support team see what is urgent, who raised it and when it is due.' },
      ] },
    ]),
    section('ideate', [
      { type: 'steps', items: [
        { title: 'Scan', text: 'Collection or ticket list' },
        { title: 'Filter', text: 'Category, price or status' },
        { title: 'Open', text: 'Full details' },
        { title: 'Act', text: 'Buy or update' },
      ] },
    ]),
    section('design', [
      { type: 'h3', text: 'Desket' },
      { type: 'images', items: [{ src: dkHome, alt: 'Desket home page with spring collection', caption: 'A single strong collection image opens the home page.' }] },
      { type: 'images', cols: 2, items: [
        { src: dkFilter, alt: 'Desket product list with filters', caption: 'Search, price and category filters.' },
        { src: dkArticle, alt: 'Desket article page about choosing a work chair', caption: 'Articles support the buying decision.' },
      ] },
      { type: 'images', items: [{ src: dkPhone, alt: 'Desket store on a phone', caption: 'Mobile home page.' }] },
      { type: 'h3', text: 'TicketWise' },
      { type: 'images', items: [{ src: twTable, alt: 'TicketWise ticket management table', caption: 'Ticket list with product, category, priority, status, owner and dates.' }] },
      { type: 'images', cols: 2, items: [
        { src: twLogin, alt: 'TicketWise sign in page', caption: 'Sign-in page.' },
        { src: twPhone, alt: 'TicketWise on a phone', caption: 'Responsive sign-in on mobile.' },
      ] },
    ]),
    section('validate', [{ type: 'p', text: 'No test record exists for these projects, so no usability result is claimed.' }]),
    section('deliver', [
      { type: 'p', text: 'Desket runs on WordPress and WooCommerce. TicketWise is built with .NET 8 Blazor, MudBlazor and SQL Server.' },
    ]),
    section('outcome', [{ type: 'p', text: 'Both projects reached a working build. No commercial or usage results are claimed.' }]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'Brand boards, UI and development.' },
        { title: 'What I learned', text: 'A dense table needs a clear first column and fewer colours than a marketing page.' },
        { title: 'What I would improve', text: 'Add saved filters to TicketWise and room-based browsing to Desket.' },
      ] },
    ]),
  ],
  related: ['lunio-taiwan-ecommerce', 'dropstock', 'luniolife-taiwan-ecommerce'],
};
