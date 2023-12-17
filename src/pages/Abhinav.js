import './Abhinav.css';
import menutable from "../assets/abhinav/table.webp";
import kavita from "../assets/abhinav/kavita.webp";
import Nashik from "../assets/abhinav/nashik.webp";
import sansar from "../assets/abhinav/sansar.webp";
import chitra from "../assets/abhinav/chitra.webp";
import shidori from "../assets/abhinav/shidori.webp";

function Abhinav() {
  return (
    <>
    <div className='custom-container'>
       <h1 className='text-center fw-bold mb-2'  style={{ color: '#8F2A34' }}> -&nbsp;अभिनव प्रयोग&nbsp;-</h1>
      <br/>
      <div className="feature-parent   text-center">
        <div className="feature-child text-center" >
          <div className="custom-card">
            <img className="abhinavimg "  src={menutable} alt='मेनू कार्ड ऐवजी पुस्तकांची मांडणी' />
            <div className="card-body">
              <h5 className="fw-bold">मेनू कार्ड ऐवजी पुस्तकांची मांडणी</h5>
              <p>
              हॉटेलमधील प्रत्येक टेबलवरील स्टॅण्ड मध्ये दोन पुस्तके ठेवली आहेत. जेवणाची ऑर्डर येईपर्यंत प्रत्येक जण मोबाईल बाजूला ठेऊन पुस्तके वाचतात. जेवणामुळे पोटाची भूक भागतेच मात्र पुस्तकांच्या वाचनाने ज्ञानाची भूक देखील भागवली जाते.
              </p>
            </div>
          </div>
        </div>
        <div className="feature-child text-center">
          <div className="custom-card" >
            <img className="abhinavimg"   src={kavita} alt='कवितेची भिंत' />
            <div className="card-body">
              <h5 className="fw-bold">कवितेची भिंत</h5>
              <p className='mb-4'>
              महाराष्ट्रातील नामवंत कवींच्या विविध विषयांना स्पर्श करणाऱ्या आशयपूर्ण कवितांची अक्षरचित्रे तयार करून ती हॉटेलमधील भिंतीवर दर्शनी भागात लावली आहेत. त्यातून आगळीवेगळी ‘कवितेची भिंत’ साकारण्यात आली आहे.
              </p>
            </div>
          </div>
        </div>
        <div className="feature-child text-center">
          <div className="custom-card">
            <img className="abhinavimg"  src={Nashik} alt='नाशिक दर्शन'/>
            <div className="card-body">
              <h5 className="fw-bold">नाशिक दर्शन</h5>
              <p>
              नाशिकमधील काही निवडक तीर्थक्षेत्र, पर्यटनस्थळे आणि महत्त्वपूर्ण ठिकाणांची छायाचित्रे हॉटेलमध्ये लावण्यात आली आहेत. येणाऱ्या ग्राहकांना नाशिकची ओळख व्हावी ही त्यामागची आजीची भावना आहे.
              </p>
            </div>
          </div>
        </div>
        <div className="feature-child text-center">
          <div className="custom-card">
            <img className="abhinavimg"  src={sansar} alt='संस्कार गोष्टी' />
            <div className="card-body">
              <h5 className="fw-bold">संस्कार गोष्टी</h5>
              <p>
              हॉटेलमध्ये आल्यानंतर काही जुन्या गोष्टी, वस्तू, साहित्य यांची आकर्षक मांडणी करून ग्राहकांना जुन्या गोष्टींची ओळख करून देण्याचा प्रयत्न आजीने या मार्फत केला आहे. 
              </p>
            </div>
          </div>
        </div>
        <div className="feature-child text-center">
          <div className="custom-card">
            <img className="abhinavimg"  src={shidori} alt='आजीची शिदोरी' />
            <div className="card-body ">
              <h5 className="fw-bold">आजीची शिदोरी</h5>
              <p>
              अवांतर वाचनाची गोडी लागावी म्हणून आजीने हॉटेलच्या परिसरात असलेल्या झाडांखाली, टेबलवर ‘ज्ञानाची शिदोरी’ ठेवली आहेत. विविध पुस्तकांच्या शिदोरीमधून ज्ञानाची भूक भागविण्याची अनोखी कल्पना यातून साकारली आहे.
              </p>
            </div>
          </div>
        </div>
        <div className="feature-child text-center" >
          <div className="custom-card">
            <img className="abhinavimg"  src={chitra} alt='चित्रमय प्रबोधन' />
            <div className="card-body text-center">
              <h5 className="fw-bold" >चित्रमय प्रबोधन</h5>
              <p>
              वाचनाने माणसाचे आयुष्य बदलते हे दर्शविणारे अनेक बोलके चित्रे येथे पाहायला मिळतात. हे चित्र वाचनाचे महत्त्व अधोरेखित करतात. मुलांमध्ये वाचनाविषयीची आवड निर्माण व्हावी यासाठी हे चित्रमय प्रबोधन साकारले आहे.
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default Abhinav;
