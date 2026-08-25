import { BlueprintLoader } from "@/components/ui/blueprint-loader";

export default function Loading() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 pt-28 pb-24">
      <BlueprintLoader />
    </div>
  );
}
