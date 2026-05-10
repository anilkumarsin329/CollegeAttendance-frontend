const Card = ({ title, value, children }) => (
  <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
    <p className="text-sm text-gray-600">{title}</p>
    <h3 className="mt-1 text-2xl font-semibold text-gray-900">{value}</h3>
    {children}
  </div>
);

export default Card;
