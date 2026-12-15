function Button({ label, onClick, selected }) {
  return (
    <button
      type="button"
      className={selected ? "button selected" : "button"}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;