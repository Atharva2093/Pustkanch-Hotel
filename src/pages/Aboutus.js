import React from 'react'
import FootNavbar from './FootNavbar';
import { Helmet } from 'react-helmet';
function Aboutus() {
  return (
    <>
    <Helmet>
      <title>About Us</title>
      <meta name="description" content="Welcome to the Pustkanch Hotel" /> 
     <meta name="keywords" content="Pustakancha Hotel Menu,Nashik,Hotel,Aajinch Hotel,pustkancha,About Us " />
     <link rel='canonical' href="https://pustakanchhotel.com/aboutus" />

     </Helmet>
    <div className='main'>
     <div className='custom-container px-2'>
     <h1 className='text-center mt-3 '> About Us</h1>
     <div  className="container-fluid text-dark my-3 py-4 px-2  shadow justify-content-start text-start" style={{ borderRadius: '15px', padding: '20px' }}>
       
      <p>
     
      Welcome to the “Pustkanch Hotel” , where you may enjoy delicious food and reading. “Pustkanch Hotel”, founded on DEC 30 , 2010, by Smt. Bhimabai Sampat Jondhale, also known as "Pustkanchi Aai" (Mother of Books), is a retreat for individuals who value exquisite food and the wonderful pleasure of immersing themselves in a good book.</p>
<h6 className='fw-bold'>Menu</h6>
<p>We believe in nourishing both the mind and the body at “Pustkanch Hotel”. Our menu features a wide variety of delectable Indian vegetarian dishes that are lovingly made using fresh, locally sourced ingredients. Every dish is intended to tantalise your taste buds and satisfy your appetite, giving you a wonderfully flavorful experience that nurtures your soul.</p>
<h6 className='fw-bold'>Literary Ambiance</h6>
<p>
We are dedicated to developing a literary atmosphere, which makes “Pustkanch Hotel” unique. Within our pleasant entity, you'll find dedicated places covered with bookcases with a vast collection of literary jewels from all genres. Our assortment includes works for readers of all ages and interests, ranging from fascinating novels to thought-provoking non-fiction and delightful children's storybooks. You can browse our library, relax, and lose yourself in the world of words as you indulge in our mouthwatering meals.
</p>
<h6 className='fw-bold'>Community Engagement</h6>
<p>The “Pustkanch Hotel” serves as the hub for gatherings and cultural events in addition to being a dining venue. We regularly organize a variety of activities such as book groups, author readings, poetry nights, and cultural showcases. Literature lovers, creative, and thinkers have a place to congregate, share ideas, and appreciate the beauty of literature at such gatherings. Join us for an enlightening experience that feeds your intellect as well as your stomach.
Pustkanch Hotel is not just a place to dine; it's a hub for community engagement and cultural activities. We regularly host a multitude of events, including book clubs, author readings, poetry nights, and cultural showcases. These events provide platforms for literature enthusiasts, artists, and thinkers to come together, exchange ideas, and celebrate the beauty of the written word. Join us for an enriching experience that goes beyond the plate and nourishes your mind.</p>
<h6 className='fw-bold'>Social Impact</h6>
<p>
Beyond our passion for good cuisine and reading, “Pustkanch Hotel” is committed to having a constructive influence on society. We are actively involved in social work activities, collaborating with local charities and organisations to support causes that benefit communities. With our efforts, we hope to change the world, one book at a time. We passionately believe in the transformational power of books and information. Visit “Pustkanch Hotel”to experience a unique blend of culinary delights and literary culture. Try our savoury vegetarian Indian food, get lost in the exhilaration of reading, and join our lively neighborhood. We look forward to welcoming you as we celebrate the harmonious combination of cuisine, books, and a shared passion for cultural experiences.
      </p>
      <p className='text-end'>Pustkanch Hotel Relax Corner</p>
      </div>
      </div>
      </div>
      <FootNavbar />
    </>
  )
}

export default Aboutus;
