import React from 'react';
import './OurServices.css';
import party from '../assets/services/party.webp';
import book from '../assets/services/book.webp';
import meet from '../assets/services/meet.webp';
import old from '../assets/services/old.webp';
import talk from '../assets/services/talk.webp';
import visit from '../assets/services/visit.webp';
import women from '../assets/services/women.webp';
import bookpb from '../assets/services/bookpb.webp';
const Service = ({ title, description, imageUrl }) => {
    return (
        <div className="service-item">
            {imageUrl && <img src={imageUrl} alt={title} className="service-image" />}
            <h5>{title}</h5>
            <p>{description}</p>
        </div>
    );
};

const OurServices = () => {
    const services = [
        {
            title: 'आनंदाचे क्षण (सेलिब्रेशन)',
            description: 'Host your parties and events with us!',
            imageUrl: party,
        },
        {
            title: 'संवादिनी (कार्पोरेट मिटिंग्स्)',
            description: 'Conduct meetings in our comfortable spaces.',
            imageUrl: meet,
        },
        {
            title: 'नवी दिशा (स्कूल/कॉलेज व्हिजीट)',
            description: 'Organize educational visits for students.',
            imageUrl: visit,
        },
        {
            title: 'हितगुज (टॉक शोज्‌)',
            description: 'Enjoy engaging talk shows and discussions.',
            imageUrl: talk,
        },
        {
            title: 'सांजसावली (सिनिअर सिटीजन ट्रिप)',
            description: 'Tailored services for our beloved seniors.',
            imageUrl: old,
        },
        {
            title: 'मुक्तांगण (लेडीज स्पेशल)',
            description: 'Exclusive services and programs for women.',
            imageUrl: women,
        },
        {
            title: 'अक्षर पुस्तकालय (बुक स्टोअर्स)',
            description: 'Explore a wide range of books in our store.',
            imageUrl: book,
        },
        {
            title: 'उत्सव कलागुणांचा (कल्चरल स्पेस)',
            description: 'Celebrate cultural activities and book launches in our space.',
            imageUrl: bookpb,
        },
    ];

    return (
        <div className="our-services">
              <h1 className='text-center fw-bold mb-2' style={{ color: '#8F2A34' }}> -&nbsp;आमच्या सुविधा &nbsp;-</h1><br/>
            <div className="services-list">
                {services.map((service, index) => (
                    <Service
                        key={index}
                        title={service.title}
                        // description={service.description}
                        imageUrl={service.imageUrl}
                    />
                ))}
            </div>
        </div>
    );
};

export default OurServices;
