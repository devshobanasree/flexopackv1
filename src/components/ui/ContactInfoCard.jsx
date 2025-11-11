export default function ContactInfoCard({ title, content, children }) {
  return (
    <div className={"flex gap-x-2"}>
      <div className={"mt-1.5"}>{children}</div>
      <div>
        <h4 className={"text-sm font-medium lg:text-base"}>{title}</h4>
        <p className={"text-xs font-normal lg:text-sm"}>{content}</p>
      </div>
    </div>
  );
}
