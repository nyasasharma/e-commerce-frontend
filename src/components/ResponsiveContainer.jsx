function ResponsiveContainer({ children }) {
  return (
    <div className="w-full p-4 sm:p-8 md:p-12 lg:p-16 max-w-screen-xl mx-auto">
      {children}
    </div>
  );
}

export default ResponsiveContainer;
