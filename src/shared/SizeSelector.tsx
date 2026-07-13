// 
import { MouseEvent } from "react";

interface SizeSelectorProps {
  itemId: number;
  selectedSize: string;
  onSizeSelect: (itemId: number, size: string) => void;
  sizeError: boolean;
  availableSizes: string[];
  isOutOfStock: boolean;
}

const SizeSelector = ({
  itemId,
  selectedSize,
  onSizeSelect,
  sizeError,
  availableSizes,
  isOutOfStock,
}: SizeSelectorProps) => {
  return (
    <div
      className="size-selector"
      onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
    >
      <div className="size-options">
        {["S", "M", "L", "XL"].map((size) => {
          const isAvailable =
            !isOutOfStock && availableSizes.includes(size);

          return (
            <button
              key={size}
              className={`size-btn
              ${selectedSize === size ? "active-size" : ""}
              ${!isAvailable ? "size-unavailable" : ""}`}
              disabled={!isAvailable}
              onClick={(e: MouseEvent<HTMLButtonElement>) => {
                e.stopPropagation();

                if (!isAvailable) return;

                onSizeSelect(itemId, size);
              }}
            >
              {size}
            </button>
          );
        })}
      </div>

      {sizeError && (
        <p className="error-msg">
          Please select a size!
        </p>
      )}
    </div>
  );
};

export default SizeSelector;