import { GooeyLoader } from "@/components/ui/loader-10";

export default function GooeyLoaderDemo() {
  return (
    // A minimal container to center the component for presentation.
    <div className="flex items-center justify-center w-full min-h-[250px]">
      <GooeyLoader
        primaryColor="#e24826"
        secondaryColor="#dfd3be"
        borderColor="#e24525"
      />
    </div>
  );
}
