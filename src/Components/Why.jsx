import "../Css/Why.css";

function Why() {
  const whyItems = [
    "All Movies",
    "UI Design",
    "Easy to use",
    "Avaliable in diffrent OS",
  ];
  return (
    <section className="why padding">
      <div className="why-home aling-items-to-center">
        <div className="why-box-for-header">
          <div className="badge">
            <p>Why</p>
          </div>
          <h2 className="titles">Built for the long haul and you.</h2>
          <div className="buttons-continer">
            <button className="btn btn-green">Catagoris</button>
            <button className="btn button-unactive">Learn More</button>
          </div>
        </div>
        <div className="why-lists-continer-root">
          {whyItems.map((value, index) => {
            return (
              <div className="why-list" key={index}>
                <div className="why-list-continer">
                  <div className="why-logo"></div>
                  <div className="why-list-text">
                    <p className="why-list-header">{value}</p>
                    <p className="why-list-desc desc">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Culpa, quam?
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Why;
