function TableBody({ children }) {
  return <div className="*:flex-1 *:shrink max-xl:grid max-xl:grid-cols-1 max-xl:gap-3 max-xl:p-3 md:max-xl:grid-cols-2">{children}</div>;
}

export default TableBody;
