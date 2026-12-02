const ProjectCard = ({ image, productName, price, available }) => {
    return (
        <div className="card bg-dark text-warning border border-warning text-center">
            <img
                src={image} className="card-img-top" alt={productName} />
            <div className="card-body">
                <h5 className="card-title">{productName}</h5>
                <p className="card-text">{price}</p>
                <span className="bg">{available}</span>
            </div>
        </div>
    );
};
export default ProjectCard;