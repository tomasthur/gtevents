type FactListProps = {
  items: readonly string[];
};

export function FactList({ items }: FactListProps) {
  return (
    <ul className="border-y border-border">
      {items.map((item) => (
        <li key={item} className="border-b border-border py-5 text-base last:border-b-0 md:py-6 md:text-lg">
          {item}
        </li>
      ))}
    </ul>
  );
}
