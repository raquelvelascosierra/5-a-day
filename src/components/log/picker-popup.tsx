import { FoodIcon } from "@/components/food-icon";
import { cn } from "@/lib/utils";
import type { FoodItem } from "@/types/database";

interface PickerPopupProps {
  item: FoodItem;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
}

/** The pop-up for a held food card, with the food at the top. */
export function PickerPopup({ item, onClose, className, children }: PickerPopupProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-green-800/40"
      onClick={onClose}
    >
      <div
        className={cn("bg-white rounded-2xl shadow-xl p-5 space-y-3", className)}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <FoodIcon emoji={item.emoji} name={item.name} className="mx-auto size-14 text-4xl" />
          <p className="text-sm font-medium mt-1">{item.name}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
