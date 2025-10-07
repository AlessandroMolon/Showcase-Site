function Card ({title, img, info}){
    return(
        <div className="card">

            <img className="card-img" src={img} alt="foto profilo" style={{width: "150px"}}/>
            <h2 className="card-title">{title}</h2>

                <div className="card-body">
                    <ul className="list-group">
                       {info.map((item, index) => (
                        <li key={index}>{item}</li>
                       ))}
                    </ul>
                </div>
        </div>
    )
}

export default Card