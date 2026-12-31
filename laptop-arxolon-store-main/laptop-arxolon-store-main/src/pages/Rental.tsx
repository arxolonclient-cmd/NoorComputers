import RentalSection from "../components/RentalSection";

export function RentalPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-2 sm:px-6">
      <RentalSection showPoster />
      <p className="mt-5 text-[14.5px] leading-relaxed text-ink/70">
        Noor Computer sales aur service ke saath corporate companies ko laptops aur
        desktops rent par bhi deta hai. Rental sirf companies ke liye hai aur minimum
        quantity 5 laptops / PCs hai — dono options complete setup ke saath milte hain.
        Apni company ki zaroorat WhatsApp par bata dein, Noor Computer aap ko sahi
        plan aur total cost saaf bata dega.
      </p>
    </div>
  );
}

export default RentalPage;
