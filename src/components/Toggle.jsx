import Switch from "react-switch";

function Toggle({ checked, onChange }) {
  return (
    <Switch
      checked={checked}
      onChange={onChange}
      onColor="#f25c54"
      offColor="#535868"
      checkedIcon={false}
      uncheckedIcon={false}
      height={24}
      width={44}
      aria-label="Toggle extension status"
    />
  );
}

export default Toggle;