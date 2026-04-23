const RoomDetails = ({ room }) => {
    return (
        <div className="card shadow-sm mb-4 border-0">

           
            <img
                src={room.image}
                alt={room.type}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
            />

            <div className="card-body">

               
                <h5 className="card-title fw-bold">
                    {room.type} Room
                </h5>

               
                <h6 className="text-success mb-2">
                    💰 ${room.price} / night
                </h6>

                <p className="mb-2">
                    <strong>Features:</strong>
                </p>

                <div className="d-flex flex-wrap gap-2 mb-3">
                    {room.features.map((f, i) => (
                        <span
                            key={i}
                            className="badge bg-secondary"
                        >
                            {f}
                        </span>
                    ))}
                </div>

                <p>
                    <strong>Status: </strong>
                    {room.available ? (
                        <span className="badge bg-success">
                            Available
                        </span>
                    ) : (
                        <span className="badge bg-danger">
                            Not Available
                        </span>
                    )}
                </p>

            </div>
        </div>
    );
};

export default RoomDetails;