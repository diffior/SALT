import { Button } from "@/components/ui/button";

export default function Home() {
  // Mock data for restaurants
  const restaurants = [1, 2, 3, 4, 5];

  return (
    // The Container: Full screen height, scrollable, snapping
    <main className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-black text-white">
      
      {restaurants.map((item) => (
        // The "Slide": Full screen, snaps to center
        <section key={item} className="h-screen w-full snap-center flex flex-col items-center justify-center relative border-b border-gray-800">
          
          {/* Background Video Placeholder */}
          <div className="absolute inset-0 bg-zinc-900 -z-10" />
          
          {/* Content Overlay */}
          <div className="z-10 text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter">Restaurant #{item}</h1>
            <p className="text-zinc-400">Best Burger in LoDo</p>
            
            {/* Shadcn Button */}
            <Button variant="secondary" size="lg" className="rounded-full">
              View Menu & Allergens
            </Button>
          </div>
          
        </section>
      ))}
    </main>
  );
}