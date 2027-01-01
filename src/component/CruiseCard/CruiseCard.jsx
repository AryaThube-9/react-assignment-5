import "./CruiseCard.css";

function CruiseCard({index, cruise }) {
    return (
        <div className="cruise-card">
            <img
                className="cruise-card-image"
                src={cruise.image}
                alt={cruise.name}
                loading="lazy"
            />
            <div className="cruise-card-content">
                <div className="cruise-card-heading">
                    <div>
                        <h2>{cruise.name}</h2>
                        <p className="cruise-card-type">{cruise.type}</p>
                    </div>
                    <span className="cruise-card-year">{cruise.year}</span>
                </div>
                <p className="cruise-card-country">
                    Country of origin: {cruise.country_of_origin}
                </p>
                <div className="cruise-card-details">
                    <div>
                        <dt>Purpose</dt>
                        <dd>{cruise.purpose}</dd>
                    </div>
                    <div>
                        <dt>Travel</dt>
                        <dd>{cruise.travel}</dd>
                    </div>
                    <div>
                        <dt>Operations</dt>
                        <dd>{cruise.operations}</dd>
                    </div>
                    <div>
                        <dt>Price</dt>
                        <dd>{cruise.price}</dd>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CruiseCard;
