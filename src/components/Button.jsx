function Button({
  children,
  onClick,
  className = "",
  type = "button",
  disabled = false,
  ...props
}) {
  const baseStyles =
    "px-4 py-2 rounded-md font-semibold transition duration-150 ease-in-out";

  const defaultStyles = disabled
    ? "bg-gray-400 text-white cursor-not-allowed"
    : "bg-blue-600 text-white hover:bg-blue-700";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${defaultStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
