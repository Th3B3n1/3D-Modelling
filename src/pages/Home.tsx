import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <div className="image">
        <div id="headernav"></div>
        {/* Header will be absolutely positioned or fixed based on scroll over this area */}
        <div className="section1">
          <p>3D Modellezés</p>
        </div>
      </div>
      <div id="section2">
        <p className="title">Mi is az a 3D modellezés?</p>
        <div className="centeritem">
          <p>
            Nagyon leegyszerűsítve, a 3D modellezés egy olyan tevékenység, állás
            vagy akár hobbi ahol valaki valamit, akár autó vagy igazándiból bármit
            megalkot virtuálisan, háromdimenziósan egy szoftverben (blender, 3DS Max stb)
          </p>
          <img src="/images/Blender2.91.2.png" alt="Blender" />
        </div>
        <Link to="/modelling">
          <div className="undercenter">
            <span>Bővebben</span>
          </div>
        </Link>
      </div>
      <div id="section3">
        <p className="title">Ki kezdhet bele modellezésbe?</p>
        <div className="centeritem">
          <p>
            Bárki, aki tud időt szánni a megtanulására, illetve hajlandó akár
            több órát is rásszánni az életéből modellezésre.
          </p>
          <p>
            A modellezésnek is megvannak az előnyei is a hátrányai. Sok időt
            kell belefektetni, viszont ha jól sikerül akkor rengeteg pénzt ellehet
            kérni ezekért a modellekért. Szóval konkrétan az idődet adod el
            pénzért.
          </p>
        </div>
        <Link to="/modelling-2">
          <div className="undercenter">
            <span>Bővebben</span>
          </div>
        </Link>
      </div>
      <div id="section4">
        <p className="title">Mi szükséges a modellezés megtanulásához?</p>
        <div className="centeritem">
          <p>
            Nagyon egyszerű. Rengeteg program van amiben lehet modelleket
            készíteni. Ezek közül a legkiemelkedőbb a blender és a 3DS Max.
          </p>
          <p>
            Tutorialvideó rengeteg van a YouTube-on ezekről a programokról és
            szerintem ezekből a legegyszerűbb tanulni.
          </p>
          <iframe
            width="850"
            height="480"
            src="https://www.youtube.com/embed/JYuTCJjPTQU"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <Link to="/modelling-3">
          <div className="undercenter">
            <span>Bővebben</span>
          </div>
        </Link>
      </div>
    </>
  );
};

export default Home;
