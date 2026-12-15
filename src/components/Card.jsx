import Button from "./Button";
import Toggle from "./Toggle";

function Card({
  id,
  logo,
  name,
  description,
  isActive,
  onToggle,
  onRemove
}) {
  return (
    <article className="extension-card">
      <div className="card-content">
        <img src={logo} alt={`${name} logo`} />

        <div>
          <h2>{name}</h2>
          <p>{description}</p>
        </div>
      </div>

      <div className="card-actions">
        <Button
          label="Remove"
          onClick={() => onRemove(id)}
        />

        <Toggle
          checked={isActive}
          onChange={() => onToggle(id)}
        />
      </div>
    </article>
  );
}

export default Card;