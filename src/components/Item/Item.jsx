import "./Item.css";

const formatPrice = (price) => new Intl.NumberFormat("es-AR").format(price);

export const Item = ({ name, description, price, image, children }) => {

return (
    <article className="card">
      <div className="card-image">
        <img src={image} alt={`foto de ${name}`} loading="lazy" decoding="async" />
      </div>
      <h3>{name}</h3>
      <p className="card-description">{description}</p>
      <p className="card-price">${formatPrice(price)}</p>
      {children}
    </article>);


};
