const TableHead = ({ children }) => {
  return (
    <div
      className="grow flex *:flex-1 *:shrink items-center text-sm bg-panel h-10 *:grow *:px-3
    text-muted *:font-semibold max-xl:hidden"
    >
      {children}
    </div>
  );
};

export default TableHead;
