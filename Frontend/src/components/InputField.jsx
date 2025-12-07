const InputField = ({ label, type = 'text', name, value, onChange, placeholder }) => {
  return (
    <div className="mb-5">
      <label className="block text-gray-700 font-medium mb-2">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 bg-white focus:outline-none focus:border-blue-500"
        required
      />
    </div>
  );
};

export default InputField;