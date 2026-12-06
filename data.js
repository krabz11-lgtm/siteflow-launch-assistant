// SiteFlow Launch Assistant Data
const siteflowDataStructure = {
    businessType: '',
    businessName: '',
    city: '',
    whatsapp: '',
    email: '',
    services: [],
    hasBookings: false,
    checklist: {
        mustHave: {
            mobileResponsive: false,
            contactForm: false,
            whatsappButton: false,
            googleAnalytics: false
        },
        important: {
            servicesPage: false,
            googleMaps: false,
            testimonials: false,
            seoTags: false,
            socialMedia: false,
            operatingHours: false
        },
        niceToHave: {
            photoGallery: false,
            starRating: false
        }
    },
    createdAt: new Date().toISOString()
};

// Checklist items with explanations
const checklistItems = {
    mustHave: [
        {
            id: 'mobileResponsive',
            title: 'Mobile-responsive layout (320px to 1440px)',
            why: 'Most people will visit your website on their phones. A responsive design works well on all screen sizes.',
            whatGood: 'Your website looks good and works properly on phones, tablets, and computers.'
        },
        {
            id: 'contactForm',
            title: 'Contact or booking form',
            why: 'This is how customers will reach you directly from your website.',
            whatGood: 'A simple form where customers can send messages or book appointments.'
        },
        {
            id: 'whatsappButton',
            title: 'WhatsApp click-to-chat button',
            why: 'Many South African customers prefer to chat on WhatsApp.',
            whatGood: 'A big WhatsApp button that opens a chat with one tap.'
        },
        {
            id: 'googleAnalytics',
            title: 'Google Analytics 4 installed',
            why: 'This helps you understand how many people visit your website and what they look at.',
            whatGood: 'A small piece of code added to your website that tracks visits without collecting personal data.'
        }
    ],
    important: [
        {
            id: 'servicesPage',
            title: 'Services or products page',
            why: 'Customers need to know what you offer before they contact you.',
            whatGood: 'A clear page listing all your services or products with prices if applicable.'
        },
        {
            id: 'googleMaps',
            title: 'Google Maps embed and directions link',
            why: 'Helps customers find your physical location easily.',
            whatGood: 'A map showing your location and a link that opens in Google Maps for directions.'
        },
        {
            id: 'testimonials',
            title: 'Testimonials or reviews',
            why: 'Builds trust with potential customers by showing others had good experiences.',
            whatGood: 'A section with customer reviews and star ratings.'
        },
        {
            id: 'seoTags',
            title: 'SEO title tags and meta descriptions',
            why: 'Helps your website appear in Google search results.',
            whatGood: 'Short titles and descriptions for each page that tell Google what your website is about.'
        },
        {
            id: 'socialMedia',
            title: 'Social media links',
            why: 'Helps customers connect with you on other platforms.',
            whatGood: 'Links to your Facebook, Instagram, or other social media pages.'
        },
        {
            id: 'operatingHours',
            title: 'Operating hours',
            why: 'Customers need to know when you are open.',
            whatGood: 'A clear list of your opening and closing times for each day.'
        }
    ],
    niceToHave: [
        {
            id: 'photoGallery',
            title: 'Photo gallery',
            why: 'Shows your work or products visually.',
            whatGood: 'A section with high-quality photos of your work, products, or location.'
        },
        {
            id: 'starRating',
            title: 'Star rating widget',
            why: 'Quickly shows customers how good your service is.',
            whatGood: 'A simple star rating (like 4.8 out of 5) that appears on search results.'
        }
    ]
};

// Business type service suggestions
const serviceSuggestions = {
    salon: ['Haircuts', 'Hair treatments', 'Hair coloring', 'Braiding', 'Manicures', 'Pedicures', 'Hair extensions', 'Bridal styling'],
    restaurant: ['Fine dining', 'Casual dining', 'Takeaway', 'Catering', 'Events', 'Private dining', 'Sunday lunch', 'Breakfast'],
    clinic: ['General consultations', 'Specialist consultations', 'Check-ups', 'Vaccinations', 'Minor procedures', 'Chronic care', 'Maternity care'],
    law: ['Divorce cases', 'Criminal defense', 'Property law', 'Contract review', 'Business law', 'Labour law', 'Wills and estates'],
    shop: ['Clothing', 'Accessories', 'Home goods', 'Gifts', 'Stationery', 'Books', 'Electronics', 'Beauty products'],
    photographer: ['Weddings', 'Portraits', 'Events', 'Product photography', 'Family photos', 'Corporate events', 'Social media content'],
    venue: ['Weddings', 'Conferences', 'Parties', 'Meetings', 'Workshops', 'Bridal showers', 'Birthday parties', 'Corporate events']
};

// Sample report data
const sampleReport = {
    businessName: 'Glow Studio Soweto',
    businessType: 'salon',
    location: 'Soweto, Johannesburg',
    period: 'June 2024',
    visits: 1247,
    topPages: ['Home', 'Services', 'About', 'Contact', 'Gallery'],
    whatsappClicks: 89,
    formSubmissions: 42,
    topServices: ['Hair treatments', 'Haircuts', 'Braiding', 'Manicures'],
    revenue: 'R 45,230',
    insight: 'June was a strong month with a 15% increase in new customers compared to May. The most popular service was our "Natural Hair Styling" package. Consider promoting our "Summer Special" promotion in July.'
};

// Monthly report requirements
const monthlyReportRequirements = [
    'Sales figures for the month',
    'Top 3 products or services sold',
    'Any promotions or events you ran',
    'Customer feedback or complaints'
];

// Monthly report delivery info
const reportDelivery = {
    dueDate: '28th of each month',
    deliveryDate: '5th of the next month'
};
