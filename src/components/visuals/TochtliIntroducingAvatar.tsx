import tochtliIntroducingAvatar from "@/assets/images/avatar/tochtli-introducing-avatar.png";

export function TochtliIntroducingAvatar() {
  return (
    <img
      src={tochtliIntroducingAvatar}
      alt="Tochtli Introducing Avatar"
      className="absolute bottom-0 -left-9 h-30 w-auto object-cover transition-transform duration-300 ease-in-out hover:scale-110"
    />
  );
}
