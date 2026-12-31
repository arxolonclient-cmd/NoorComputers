import RentalSection from "../components/RentalSection";

export function RentalPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-2 sm:px-6">
      <RentalSection showPoster />
      <p className="mt-5 text-[14.5px] leading-relaxed text-ink/70">
        Office, business ya professional kaam ke liye laptop aur PC rent par available hain.
        Dono options complete setup ke saath milte hain. Apni zaroorat WhatsApp par bata dein,
        Noor Computer aap ko sahi plan aur total cost saaf bata dega.
      </p>
    </div>
  );
}

export default RentalPage;
