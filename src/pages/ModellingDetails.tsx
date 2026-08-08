const ModellingDetails = () => {
  return (
    <>
      <div className="image">
        <div id="headernav"></div>
        <div className="section1_1">
          <p>Még több a 3D modellezésről</p>
        </div>
      </div>
      <div id="section2_1">
        <div className="glass-card">
          <p>
            Modellezésnél a modellek vertexekből (poligon vagy pont), edgekből
            (élek) és facekből állnak. Azok a modellek amiről beszélek az általában
            játékokban jelennek meg. 3D nyomtatásnál is általában Blenderben/3DS
            Max-ban modelleznek, de nagyrészt modellek játékba kerülnek. Ezeket a
            modelleket rendereli le a videókártya és jelenití meg és ezért nem
            mindegy a vertexek elrendezése. Játéktól függő, viszont a duplikált
            vertexek (ez azt jelenti, hogy a modellben vannak olyan plusz vertexek
            amelyek ugyanazon a pozición vannak mint egy másik) akár FPS (frame
            per second) vesztést is okozhatnak úgy, hogy semmi plusz detailt vagy
            valami jót nem ad az adott modellhez.
          </p>
          <img src="/images/modeling_meshes_structure_example.svg" alt="Meshes structure" />
          <p className="sourse">Forrás: docs.blender.org</p>
          <hr />
          <p className="texttitle">
            Ezen a képen látszik igazán, hogy mennyire nem mindegy a vertexek
            elrendezése
          </p>
          <img src="/images/topology1.jpg" alt="Topology example" />
          <p className="sourse">Forrás: thilakanathanstudios.com</p>
        </div>
      </div>
    </>
  );
};

export default ModellingDetails;
