import { EmptyState } from "@/components/common/EmptyState";

export function ModulePlaceholder({
  code,
  title,
  description,
  icon: Icon,
}) {
  return (
    <EmptyState
      code={code}
      title={title}
      description={description}
      icon={Icon}
      cta="Coming online"
    />
  );
}
